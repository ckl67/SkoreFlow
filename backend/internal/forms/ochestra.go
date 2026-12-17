package forms

import (
	"errors"
	"strings"
)

// -----------------------
// RULE TO APPLY
// -----------------------
// Create → types simples
// Update → pointers
// -----------------------

// CreateOrchestraRequest defines the payload for creating a Orchestra.
type CreateOrchestraRequest struct {
	Name string `form:"name"`
}

// Keep `binding: "required"` if you want Gin to automatically reject a missing field or one with a value of 0.
type AddMemberRequest struct {
	MemberID uint32 `json:"memberId" binding:"required"`
}

// GetOrchestrasPageRequest defines pagination and filtering for orchestras listing.
type GetOrchestrasPageRequest struct {
	PaginatedRequest
	Name     *string `form:"name"`
	MemberID *uint32 `form:"member_id"`
}

type GetOrchestraMembersPageRequest struct {
	PaginatedRequest
	OrchestraID *uint32 `form:"orchestra_id"`
	MemberID    *uint32 `form:"member_id"`
}

func (req *CreateOrchestraRequest) ValidateForm() error {
	// Validate name
	if strings.TrimSpace(req.Name) == "" {
		return errors.New("Orchestra name is required")
	}

	return nil
}

func (req *GetOrchestrasPageRequest) ValidateForm() error {
	// Validate name
	if req.Name != nil {
		if strings.TrimSpace(*req.Name) == "" {
			return errors.New("Orchestra name is required")
		}

	}

	return nil
}
