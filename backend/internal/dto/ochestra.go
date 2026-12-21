package dto

import "backend/internal/models"

type OrchestraPublicResponse struct {
	ID          uint32 `json:"id"`
	Name        string `json:"name"`
	ConductorID uint32 `json:"conductor_id"`
	IsDemo      bool   `json:"is_demo"`
}

type CreateOrchestraResponse struct {
	Message string `json:"message"`
	Id      uint32 `json:"id"`
}

type AddMemberResponse struct {
	Message string `json:"message"`
	Id      uint32 `json:"id"`
}

type GetOrchestrasPageResponse struct {
	Message    string                    `json:"message"`
	Page       int                       `json:"page"`
	Limit      int                       `json:"limit"`
	TotalRows  int64                     `json:"total_rows"`
	TotalPages int                       `json:"total_pages"`
	Orchestras []OrchestraPublicResponse `json:"orchestras"`
}

type GetOrchestraResponse struct {
	Message   string                  `json:"message"`
	Orchestra OrchestraPublicResponse `json:"orchestra"`
}

// --------------------------------------------------------------------------
// Function
// --------------------------------------------------------------------------
func ToOrchestraPublicResponse(orchestra *models.Orchestra) OrchestraPublicResponse {
	return OrchestraPublicResponse{
		ID:          orchestra.ID,
		Name:        orchestra.Name,
		ConductorID: orchestra.ConductorID,
		IsDemo:      orchestra.IsDemo,
	}
}

func ToOrchestrasPublicResponse(orchestras []*models.Orchestra) []OrchestraPublicResponse {
	result := make([]OrchestraPublicResponse, len(orchestras))

	for i, u := range orchestras {
		result[i] = ToOrchestraPublicResponse(u)
	}
	return result
}
