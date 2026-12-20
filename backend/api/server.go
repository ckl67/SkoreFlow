// cspell:ignore gonic gorm storagepath
package api

import (
	"fmt"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"backend/infrastructure/config"
	"backend/infrastructure/logger"
	"backend/infrastructure/probe"
	"backend/internal/models"
	"backend/internal/services"
	"backend/pkg/storagepath"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

// ===============================================================================================
// Server represents the main application entry point.
// Responsibility:
// - Hold shared dependencies (DB, services, router)
// - Initialize application components
// - Manage lifecycle (startup, shutdown)
//
// Architecture:
// - Services contain business logic and are owned by the Server
// - Controllers are HTTP adapters (Gin) and delegate to services
// - Services are reusable across interfaces (HTTP, CLI, workers)
//
// ===============================================================================================

type Server struct {
	DB *gorm.DB

	authService      *services.AuthService
	userService      *services.UserService
	scoreService     *services.ScoreService
	composerService  *services.ComposerService
	orchestraService *services.OrchestraService
	seederService    *services.SeederService

	Router  *gin.Engine
	Version string
}

// Setup initializes the server state and application components.
func (server *Server) Setup(version string, db *gorm.DB) {

	server.Version = version
	server.DB = db

	cfg := config.Config()
	// ----------------------------------------------------
	// 1. Microservices healthcheck (CRITICAL DEPENDENCY)
	// ----------------------------------------------------

	healthURL := fmt.Sprintf("%s/health", cfg.MicroServices.ThumbnailServiceURL)

	for i := 0; i < 5; i++ {
		err := probe.CheckThumbnailService(healthURL)
		if err == nil {
			logger.Server.Info("microservices/thumbnail ready")
			break
		}

		logger.Server.Warn("microservices/thumbnail not ready, retrying... (%d/5)", i+1)
		time.Sleep(2 * time.Second)
	}

	err := probe.CheckThumbnailService(healthURL)
	if err != nil {
		logger.Server.Error("(Setup) microservices/thumbnail not available: %v", err)
		// Option A: continue anyway
		// Option B: panic (Not recommended)
		// panic(err)
	} else {
		logger.Server.Info("(Setup) microservices/thumbnail is healthy")
	}

	// ----------------------------------------------------
	// 2. Initialize services with db and path injection
	// ----------------------------------------------------

	paths := storagepath.NewPaths(
		cfg.Paths.ProjectRoot,
		cfg.Paths.DataRoot,
	)

	server.authService = services.NewAuthService(db, paths)
	server.userService = services.NewUserService(db, paths)
	server.scoreService = services.NewScoreService(db, paths)
	server.composerService = services.NewComposerService(db, paths)
	server.orchestraService = services.NewOrchestraService(db, paths)
	server.seederService = services.NewSeederService(db, paths, server.userService, server.composerService, server.scoreService)

	// ----------------------------------------------------
	// 3. Database migrations (schema sync with models)
	// ----------------------------------------------------

	// See Ochestra model !!
	// The tag of "Members []User" = `many2many:orchestra_members;`
	// in GORM defines a many-to-many relationship between
	// `Orchestra` and `User` via a join table called
	// `orchestra_members`.

	//We have to link them
	if err := server.DB.SetupJoinTable(&models.Orchestra{}, "Members", &models.OrchestraMember{}); err != nil {
		logger.DB.Error("(Setup) join table setup failed: %v", err)
	}

	if err := server.DB.SetupJoinTable(&models.User{}, "Orchestras", &models.OrchestraMember{}); err != nil {
		logger.DB.Error("(Setup) join table setup failed: %v", err)
	}

	// When foreign key constraints are in place
	// (User, Composer, Score, Orchestra, then OrchestraMember),
	// pass the referenced models before those that depend on them
	// to prevent an SQL engine from refusing to create
	// a constraint on a table that does not yet exist.
	if err := server.DB.AutoMigrate(
		&models.User{},
		&models.Score{},
		&models.Composer{},
		&models.Orchestra{},
		&models.OrchestraMember{},
	); err != nil {
		logger.DB.Error("(Setup) migration failed: %v", err)
	}

	// ----------------------------------------------------
	// 4. Register API routes
	// ----------------------------------------------------
	server.SetupRouter()
}

// ListenAndServe starts the HTTP server and manages graceful shutdown.
// Responsibilities:
// - Start HTTP listener in a non-blocking goroutine
// - Handle OS signals for graceful termination
// - Ensure external processes are properly stopped
func (server *Server) ListenAndServe(addr string) {
	srv := &http.Server{
		Addr:         addr,
		Handler:      server.Router,
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 15 * time.Second,
	}

	// Start server asynchronously
	go func() {
		logger.Server.Info("(ListenAndServe) server listening on %v", addr)
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			logger.Server.Error("(ListenAndServe) listen error: %s", err)
		}
	}()

	// Wait for OS interrupt signal (SIGINT, SIGTERM)
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	logger.Server.Info("(ListenAndServe) shutting down server...")

	logger.Server.Info("(ListenAndServe) server exited cleanly")
}
