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

type AddMemberRequest struct {
	UserID uint32 `form:"userID"`
}

func (req *CreateOrchestraRequest) ValidateForm() error {
	// Validate name
	if strings.TrimSpace(req.Name) == "" {
		return errors.New("Orchestra name is required")
	}

	return nil
}
