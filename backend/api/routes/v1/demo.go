// cspell:ignore gonic
package v1

import (
	"backend/internal/controllers"

	"github.com/gin-gonic/gin"
)

func RegisterDemoRoutes(rg *gin.RouterGroup, userCtrl *controllers.UserController, composerCtrl *controllers.ComposerController, orchestraCtrl *controllers.OrchestraController, scoreCtrl *controllers.ScoreController) {

	// demo routes
	demoGroup := rg.Group("/demo")
	{
		// Composers
		demoGroup.GET("/composers", composerCtrl.GetDemoComposersPage) // vitest
		demoGroup.GET("/composers/:id", composerCtrl.GetDemoComposer)  // vitest

		demoGroup.GET("/composers/:id/picture", composerCtrl.GetDemoComposerPicture)
		demoGroup.HEAD("/composers/:id/picture", composerCtrl.GetDemoComposerPicture)
		demoGroup.GET("/composers/:id/thumbnail", composerCtrl.GetDemoComposerThumbnail)
		demoGroup.HEAD("/composers/:id/thumbnail", composerCtrl.GetDemoComposerThumbnail)

		// Orchestra
		demoGroup.GET("/orchestras", orchestraCtrl.GetDemoOrchestrasPage)
		demoGroup.GET("/me/orchestras", userCtrl.GetDemoUserOrchestrasPage)
		demoGroup.GET("/orchestras/:id/conductor", orchestraCtrl.GetDemoOrchestraConductor)
		demoGroup.GET("/orchestras/:id/conductor/avatar", orchestraCtrl.GetDemoOrchestraConductorsAvatar)

		// Scores
		demoGroup.GET("/scores", scoreCtrl.GetDemoScoresPage) // vitest
		demoGroup.GET("/scores/:id", scoreCtrl.GetDemoScore)  // vitest

		// Partial update (annotations only BUT All the annotations)
		demoGroup.PATCH("/scores/:id/annotations", scoreCtrl.UpdateDemoAnnotations)

		demoGroup.GET("/scores/:id/file", scoreCtrl.GetDemoScoreFile)
		demoGroup.HEAD("/scores/:id/file", scoreCtrl.GetDemoScoreFile)
		demoGroup.GET("/scores/:id/thumbnail", scoreCtrl.GetDemoScoreThumbnail)
		demoGroup.HEAD("/scores/:id/thumbnail", scoreCtrl.GetDemoScoreThumbnail)

	}
}
