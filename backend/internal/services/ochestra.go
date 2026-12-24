//cspell:words	 storagepath
package services

import (
	"backend/assets"
	"backend/infrastructure/config"
	"backend/infrastructure/logger"
	"backend/internal/apperrors"
	"backend/internal/forms"
	"backend/internal/models"
	"backend/pkg/format"
	"backend/pkg/storagepath"
	"errors"
	"strings"

	"gorm.io/gorm"
)

// OrchestraService handles orchestra-related business logic and orchestration.
type OrchestraService struct {
	db    *gorm.DB
	paths *storagepath.Paths
}

// NewOrchestraService creates a new instance of OrchestraService.
func NewOrchestraService(db *gorm.DB, paths *storagepath.Paths) *OrchestraService {
	return &OrchestraService{
		db:    db,
		paths: paths,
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

// AddMember adds a user to an orchestra idempotently.
// Returns the orchestra, whether the user was already a member, and any technical/domain error.
func (s *OrchestraService) AddMember(
	uid uint32,
	userRole int,
	orchestraID uint32,
	memberUserID uint32,
) (*models.Orchestra, bool, error) {

	logger.Orchestra.Debug("(AddMember Service) UID=%d Role=%d OrchestraID=%d MemberUserID=%d", uid, userRole, orchestraID, memberUserID)

	// 1. Only a user with CanBeConductor=true can add members
	conductor := models.User{}
	if err := conductor.FindByID(s.db, uid); err != nil {
		return nil, false, apperrors.ErrUserNotFound
	}
	if !conductor.CanBeConductor {
		return nil, false, apperrors.ErrUserMustBeConductor
	}

	// 2. Mandatory IDs validation
	if orchestraID == 0 || memberUserID == 0 {
		return nil, false, apperrors.ErrOrchestraMandatory
	}

	// 3. Load orchestra and verify conductor ownership
	orchestra := models.Orchestra{}
	if err := orchestra.FindByID(s.db, orchestraID, false); err != nil {
		return nil, false, apperrors.ErrOrchestraNotFound
	}
	if orchestra.ConductorID != uid {
		return nil, false, apperrors.ErrAccessForbidden
	}

	// 4. Load target user to add
	member := models.User{}
	if err := member.FindByID(s.db, memberUserID); err != nil {
		return nil, false, apperrors.ErrUserNotFound
	}

	// 5. Check existing membership idempotently
	count, err := orchestra.FindMemberByID(s.db, member.ID)
	if err != nil {
		logger.Orchestra.Error("(AddMember Service) failed to check existing membership: %v", err)
		return nil, false, err
	}
	if count > 0 {
		logger.Orchestra.Debug("(AddMember Service) user %d is already a member of orchestra %d", member.ID, orchestra.ID)
		return &orchestra, true, nil
	}

	// 6. Persist membership via GORM association (orchestra_members)
	if err := orchestra.AddMember(s.db, &member); err != nil {
		logger.Orchestra.Error("(AddMember Service) failed to add member: %v", err)
		return nil, false, err
	}

	return &orchestra, false, nil
}

// GetOrchestrasPage
// Retrieves a paginated list of orchestras based on search criteria.
//
//	if userID = conductor, we will list all the orchestras belonging to the conductor
//	if user Role = admin, we will list all the orchestras
func (s *OrchestraService) GetOrchestrasPage(userID uint32, isDemo bool, form forms.GetOrchestrasPageRequest) (*models.Pagination, error) {

	var conductorFilter *uint32

	if form.Page <= 0 {
		form.Page = 1
	}
	if form.Limit <= 0 {
		form.Limit = 10
	}

	pagination := models.Pagination{
		Sort:       form.SortBy,
		SearchMode: form.SearchMode,
		Limit:      form.Limit,
		Page:       form.Page,
	}

	// 1. Only user with CanBeConductor=true or admin can list the orchestra,
	user := models.User{}
	if err := user.FindByID(s.db, userID); err != nil {
		return nil, apperrors.ErrUserNotFound
	}

	if user.Role == config.RoleAdmin {
		conductorFilter = nil
	} else {
		if !user.CanBeConductor {
			return nil, apperrors.ErrUserMustBeConductor
		}
		conductorFilter = &userID
	}

	// As soon we provide a MemberID, we want to recover all orchestras
	// for the MemberID
	//if (form.MemberID != nil) && (*form.MemberID != 0) {
	//	conductorFilter = nil
	//}

	// Verify allowed Sort & SearchMode
	pagination.Sort = pagination.GetSort()
	pagination.SearchMode = pagination.GetSearchMode()

	logger.Orchestra.Debug("(Service - GetOrchestrasPage): sort=%s searchMode=%s ",
		pagination.Sort,
		pagination.SearchMode)

	// form.Name or form.MemberID can be nil
	result, err := models.ListOrchestras(s.db, conductorFilter, &pagination, form.Name, form.MemberID, isDemo)
	if err != nil {
		logger.Orchestra.Error("Failed to list orchestras: %v", err)
		return nil, err
	}

	if result == nil || len(result.Rows.([]*models.Orchestra)) == 0 {
		if form.Name != nil {
			logger.Orchestra.Warn("No orchestras found for search: %s", *form.Name)
		} else {
			logger.Orchestra.Warn("No orchestras found")
		}
	}

	return result, err
}

// GetOrchestraMembersPage
// Retrieves a paginated list of users based on search criteria.
func (s *OrchestraService) GetOrchestraMembersPage(userID uint32, isDemo bool, form forms.GetOrchestraMembersPageRequest) (*models.Pagination, error) {

	if form.Page <= 0 {
		form.Page = 1
	}
	if form.Limit <= 0 {
		form.Limit = 10
	}

	if form.OrchestraID == nil || *form.OrchestraID == 0 {
		return nil, apperrors.ErrOrchestraInvalidID
	}
	orchestraID := *form.OrchestraID

	pagination := models.Pagination{
		Sort:       form.SortBy,
		SearchMode: form.SearchMode,
		Limit:      form.Limit,
		Page:       form.Page,
	}

	// 1. Only user with CanBeConductor=true or admin can list the orchestra,
	user := models.User{}
	if err := user.FindByID(s.db, userID); err != nil {
		return nil, apperrors.ErrUserNotFound
	}
	if user.Role != config.RoleAdmin {
		if !user.CanBeConductor {
			return nil, apperrors.ErrUserMustBeConductor
		}
	}
	// 3. Load orchestra and verify conductor ownership
	// checks that the conductor checks only his orchestras
	orchestra := models.Orchestra{}
	if user.Role != config.RoleAdmin {
		if err := orchestra.FindByID(s.db, orchestraID, false); err != nil {
			return nil, apperrors.ErrOrchestraNotFound
		}
		if orchestra.ConductorID != userID {
			return nil, apperrors.ErrAccessForbidden
		}
	}

	pagination.Sort = pagination.GetSort()
	pagination.SearchMode = pagination.GetSearchMode()

	logger.Orchestra.Debug("(Service - GetOrchestraMembersPage): sort=%s searchMode=%s ",
		pagination.Sort,
		pagination.SearchMode)

	result, err := models.ListOrchestraMembers(s.db, orchestraID, &pagination, form.MemberID, isDemo)
	if err != nil {
		logger.Orchestra.Error("Failed to list users: %v", err)
		return nil, err
	}

	if result == nil || len(result.Rows.([]*models.User)) == 0 {
		logger.Orchestra.Warn("No users found")
	}

	return result, err
}

// Conductor (orchestraID) or Admin recovers the Avatar file of a user (userID)
// c.File("/storage/users/user-42.png")
func (s *OrchestraService) MemberAvatarFile(userID uint32, orchestraID uint32, memberID uint32, isDemo bool) (string, error) {
	var user models.User
	var orchestra models.Orchestra
	var member models.User

	if err := user.FindByID(s.db, userID); err != nil {
		return "", apperrors.ErrUserNotFound
	}

	if err := orchestra.FindByID(s.db, orchestraID, false); err != nil {
		return "", apperrors.ErrOrchestraNotFound
	}

	if err := member.FindByID(s.db, memberID); err != nil {
		return "", apperrors.ErrUserNotFound
	}

	if user.Role != config.RoleAdmin && orchestra.ConductorID != userID {
		return "", apperrors.ErrUserMustBeConductor
	}

	// check that memberID is indeed a member of orchestraID (and handle isDemo if necessary)
	count, err := orchestra.FindMemberByID(s.db, memberID)
	if err != nil {
		logger.Orchestra.Error("(MemberAvatarFile) failed to check memberID: %d", memberID)
		return "", err
	}
	if count == 0 {
		logger.Orchestra.Error("(MemberAvatarFile) failed to check memberID=%d orchestraID=%d: %v", memberID, orchestraID, err)
		return "", apperrors.ErrUserNotFound
	}

	if asset, ok := assets.GetDefaultAvatar(member.Avatar); ok {
		logger.User.Debug("(MemberAvatarFile) member.Avatar %s asset=%s", member.Avatar, asset)
		return s.paths.ResolveAssetRoot(asset), nil
	}

	logger.User.Debug("(MemberAvatarFile) Avatar=%s", member.Avatar)
	return s.paths.ResolveDataRoot(member.Avatar), nil
}

func (s *OrchestraService) ConductorAvatarFile(userID uint32, orchestraID uint32, isDemo bool) (string, error) {
	if userID == 0 || orchestraID == 0 {
		return "", apperrors.ErrOrchestraInvalidID
	}

	var orchestra models.Orchestra
	if err := orchestra.FindByID(s.db, orchestraID, isDemo); err != nil {
		return "", apperrors.ErrOrchestraNotFound
	}

	var user models.User
	if err := user.FindByID(s.db, userID); err != nil {
		return "", apperrors.ErrUserNotFound
	}

	count, err := orchestra.FindMemberByID(s.db, userID)
	if err != nil {
		logger.Orchestra.Error("(ConductorAvatarFile) failed to check userID=%d orchestraID=%d: %v", userID, orchestraID, err)
		return "", err
	}
	if count == 0 {
		return "", apperrors.ErrOrchestraUserNotBelongingToOrchestra
	}

	if orchestra.ConductorID == 0 {
		return "", apperrors.ErrUserNotFound
	}

	var conductor models.User
	if err := conductor.FindByID(s.db, orchestra.ConductorID); err != nil {
		return "", apperrors.ErrUserNotFound
	}

	if asset, ok := assets.GetDefaultAvatar(conductor.Avatar); ok {
		logger.User.Debug("(MemberAvatarFile) member.Avatar %s asset=%s", conductor.Avatar, asset)
		return s.paths.ResolveAssetRoot(asset), nil
	}

	logger.User.Debug("(MemberAvatarFile) Avatar=%s", conductor.Avatar)
	return s.paths.ResolveDataRoot(conductor.Avatar), nil

}

// GetOrchestra
// Retrieves a orchestra by its ID.
// No authorization required (public access).
func (s *OrchestraService) GetOrchestra(OrchestraID uint32, isDemo bool) (*models.Orchestra, error) {
	var orchestra models.Orchestra // or orchestra := models.Orchestra{}
	// `orchestra` is an addressable value (struct): Go rewrites the call as (&orchestra).FindByID()
	err := orchestra.FindByID(s.db, OrchestraID, isDemo)
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, apperrors.ErrOrchestraNotFound
		}
		return nil, err
	}

	return &orchestra, nil
}

// GetOrchestraConductor returns for any users belonging to orchestra's id (/:id)
// the conductor (user) profile information
func (s *OrchestraService) GetOrchestraConductor(userID uint32, orchestraID uint32, isDemo bool) (*models.User, error) {

	if userID == 0 || orchestraID == 0 {
		return nil, apperrors.ErrOrchestraInvalidID
	}

	// Find user
	user := models.User{}
	if err := user.FindByID(s.db, userID); err != nil {
		return nil, apperrors.ErrUserNotFound
	}

	// Load orchestra
	orchestra := models.Orchestra{}
	if err := orchestra.FindByID(s.db, orchestraID, false); err != nil {
		return nil, apperrors.ErrOrchestraNotFound
	}

	if orchestra.ConductorID == 0 {
		return nil, apperrors.ErrUserNotFound
	}
	// Conductor ID
	conductorID := orchestra.ConductorID

	// Verify that user : userID belongs to Orchestra : orchestraID
	count, err := orchestra.FindMemberByID(s.db, userID)
	if err != nil {
		logger.Orchestra.Error("Failed to find user %d in orchestras %d: %v", userID, orchestraID, err)
		return nil, err
	}

	if count == 0 {
		logger.Orchestra.Error("Failed to find user %d in orchestras %d", userID, orchestraID)
		return nil, apperrors.ErrOrchestraUserNotBelongingToOrchestra
	}
	conductor := models.User{}
	// User has been found in the orchestra
	if count > 0 {
		logger.Orchestra.Debug("(GetOrchestraConductor) Requesting user %d, has been found in Orchestra %d", userID, orchestraID)

		// Now we will recover the conductor profile
		if err := conductor.FindByID(s.db, conductorID); err != nil {
			return nil, apperrors.ErrUserNotFound
		}

	} else {
		logger.Orchestra.Debug("(GetOrchestraConductor) Requesting user %d, has NOT been found in Orchestra %d", userID, orchestraID)
	}

	return &conductor, nil

}
