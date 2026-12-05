package controllers

import "backend/internal/services"

type OrchestraController struct {
	orchestraService *services.OrchestraService
}

func NewOrchestraController(
	orchestraService *services.OrchestraService,
) *OrchestraController {

	return &OrchestraController{
		orchestraService: orchestraService,
	}
}
