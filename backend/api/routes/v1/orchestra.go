// cspell:ignore gonic
package v1

import (
	"backend/internal/controllers"
	"backend/middlewares"

	"github.com/gin-gonic/gin"
)

func RegisterOrchestraRoutes(rg *gin.RouterGroup, orchestraCtrl *controllers.OrchestraController) {

	// orchestra self-management
	orchestraGroup := rg.Group("/")
	// protected routes
	orchestraGroup.Use(middlewares.AuthMiddleware())
	{
		// Return Json
		orchestraGroup.GET("/me", orchestraCtrl.Create) // vitest

		// -----------------------------------------------------
	}
}
