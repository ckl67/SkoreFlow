//cspell:words	 storagepath
package services

import (
	"backend/infrastructure/logger"
	"backend/internal/apperrors"
	"backend/internal/forms"
	"backend/internal/models"
	"backend/pkg/format"
	"strings"

	"gorm.io/gorm"
)

// OrchestraService handles orchestra-related business logic and orchestration.
type OrchestraService struct {
	db *gorm.DB
}

// NewOrchestraService creates a new instance of OrchestraService.
func NewOrchestraService(db *gorm.DB) *OrchestraService {
	return &OrchestraService{
		db: db,
	}
}

// CreateOrchestra
func (s *OrchestraService) CreateOrchestra(
	uid uint32,
	userRole int,
	req forms.CreateOrchestraRequest,
) (*models.Orchestra, error) {

	logger.Orchestra.Debug("(CreateOrchestra Service) UID=%d Role=%d Name=%s", uid, userRole, req.Name)

	// 1. Only user with CanBeConductor=true can create an orchestra
	user := models.User{}
	if err := user.FindByID(s.db, uid); err != nil {
		return nil, apperrors.ErrUserNotFound
	}

	if !user.CanBeConductor {
		return nil, apperrors.ErrUserMustBeConductor
	}

	// 2. Mandatory fields validation
	if req.Name == "" {
		return nil, apperrors.ErrOrchestraNameMandatory
	}

	safeName := format.SanitizeName(req.Name)

	// 3. Build model with default values
	orchestra := models.Orchestra{
		ConductorID: uid,
		Name:        req.Name,
		SafeName:    safeName,
	}

	// 4. Database persistence (orchestra)
	if err := orchestra.Create(s.db); err != nil {
		if strings.Contains(err.Error(), "UNIQUE") {
			logger.Orchestra.Error("(CreateOrchestra Service) duplicate entry: %v", err)
			return nil, apperrors.ErrOrchestraAlreadyExists
		}
		logger.Orchestra.Error("(CreateOrchestra Service) DB error: %v", err)
		return nil, err
	}

	// 5. Database persistence (initial membership in orchestra_members)
	//if err := s.db.Model(&orchestra).Association("Members").Append(&user); err != nil {
	//	logger.Orchestra.Error("(CreateOrchestra Service) failed to add creator to orchestra_members: %v", err)
	//	return nil, err
	//}

	logger.Orchestra.Debug("(CreateOrchestra Service) orchestra created: %s", orchestra.SafeName)
	return &orchestra, nil
}

// AddMember adds a user to an orchestra after verifying
// conductor permissions and entities.
// Return only Orchestra
func (s *OrchestraService) AddMember(
	uid uint32,
	userRole int,
	orchestraID uint32,
	memberUserID uint32,
) (*models.Orchestra, error) {

	logger.Orchestra.Debug("(AddMember Service) UID=%d Role=%d OrchestraID=%d MemberUserID=%d", uid, userRole, orchestraID, memberUserID)

	// 1. Only a user with CanBeConductor=true can add members
	conductor := models.User{}
	if err := conductor.FindByID(s.db, uid); err != nil {
		return nil, apperrors.ErrUserNotFound
	}
	if !conductor.CanBeConductor {
		return nil, apperrors.ErrUserMustBeConductor
	}

	// 2. Mandatory IDs validation
	if orchestraID == 0 || memberUserID == 0 {
		return nil, apperrors.ErrOrchestraMandatory
	}

	// 3. Load orchestra and verify conductor ownership
	orchestra := models.Orchestra{}
	if err := orchestra.FindByID(s.db, orchestraID); err != nil {
		return nil, apperrors.ErrOrchestraNotFound
	}
	if orchestra.ConductorID != uid {
		return nil, apperrors.ErrAccessForbidden
	}

	// 4. Load target user to add
	member := models.User{}
	if err := member.FindByID(s.db, memberUserID); err != nil {
		return nil, apperrors.ErrUserNotFound
	}

	// 5. Persist membership via GORM association (orchestra_members)
	if err := orchestra.AddMember(s.db, &member); err != nil {
		logger.Orchestra.Error("(AddMember Service) failed to add member: %v", err)
		return nil, err
	}

	return &orchestra, nil
}
