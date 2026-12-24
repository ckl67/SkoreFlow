// cspell:ignore gonic
package v1

import (
	"backend/internal/controllers"
	"backend/middlewares"

	"github.com/gin-gonic/gin"
)

// POST	/orchestras	Set up an orchestra 														*
// GET	/orchestras	List my orchestras
// GET	/orchestras/:id	Enquire about a band
// PUT	/orchestras/:id	Edit an orchestra
// DELETE	/orchestras/:id	Delete an orchestra
// POST	/orchestras/:id/members	Add a musician											*
// DELETE	/orchestras/:id/members/:userId	Remove a musician

func RegisterOrchestraRoutes(rg *gin.RouterGroup, orchestraCtrl *controllers.OrchestraController) {

	// orchestra self-management
	orchestraGroup := rg.Group("/")
	// protected routes
	orchestraGroup.Use(middlewares.AuthMiddleware())
	{
		// Return Json
		orchestraGroup.POST("/orchestras", orchestraCtrl.CreateOrchestra)       // --vitest
		orchestraGroup.POST("/orchestras/:id/members", orchestraCtrl.AddMember) // --vitest

		orchestraGroup.GET("/orchestras", orchestraCtrl.GetOrchestrasPage)
		orchestraGroup.GET("/orchestras/:id", orchestraCtrl.GetOrchestra)

		orchestraGroup.GET("/orchestras/members", orchestraCtrl.GetOrchestraMembersPage)

		orchestraGroup.GET("/orchestras/:id/conductor", orchestraCtrl.GetOrchestraConductor)

		orchestraGroup.GET("/orchestras/:id/members/:member_id/avatar", orchestraCtrl.GetOrchestraMembersAvatar)
		orchestraGroup.GET("/orchestras/:id/conductor/avatar", orchestraCtrl.GetOrchestraConductorsAvatar)

		// -----------------------------------------------------
	}
}
