package controllers

import (
	"backend/infrastructure/config"
	"backend/infrastructure/logger"
	"backend/internal/apperrors"
	"backend/internal/dto"
	"backend/internal/forms"
	"backend/internal/models"
	"backend/internal/services"
	"backend/pkg/responses"
	"errors"
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

// We create a struct for the controller that contains its dependencies (services)
type OrchestraController struct {
	service *services.OrchestraService
}

func NewOrchestraController(s *services.OrchestraService) *OrchestraController {
	return &OrchestraController{service: s}
}

// CreateOrchestra handles creating a new orchestra
func (ctrl *OrchestraController) CreateOrchestra(c *gin.Context) {
	// 1. User context
	uid := c.GetUint32("user_id")
	userRole := c.GetInt("user_role")

	// 2. Form binding
	var form forms.CreateOrchestraRequest
	if err := c.ShouldBind(&form); err != nil {
		responses.FAIL(c, http.StatusBadRequest, err)
		return
	}

	logger.Orchestra.Debug("(CreateOrchestra) Request by User ID: %d with User Role: %d form: %v\n", uid, userRole, form)

	// 3. Validation
	if err := form.ValidateForm(); err != nil {
		responses.FAIL(c, http.StatusBadRequest, err)
		return
	}

	// 4. Service call (passing file handle to service)
	orchestraCreated, err := ctrl.service.CreateOrchestra(uid, userRole, form)

	if err != nil {
		logger.Orchestra.Error("(CreateOrchestra Controller) Error returned by service: %v", err)
		switch err {

		case apperrors.ErrUserMustBeConductor:
			responses.FAIL(c, http.StatusForbidden, err) // 403
		case apperrors.ErrOrchestraAlreadyExists:
			responses.FAIL(c, http.StatusConflict, err) // 409
		case apperrors.ErrAccessForbidden:
			responses.FAIL(c, http.StatusForbidden, err) // 403
		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	// 5. Response
	response := dto.CreateOrchestraResponse{
		Message: "Orchestra created successfully",
		Id:      orchestraCreated.ID,
	}
	responses.SUCCESS(c, http.StatusCreated, response)

}

// AddMember adds a user to an existing orchestra.
func (ctrl *OrchestraController) AddMember(c *gin.Context) {
	// 1. User context (conductor making the request)
	uid := c.GetUint32("user_id")
	userRole := c.GetInt("user_role") // Not used for now

	logger.Orchestra.Debug("(Controller AddMember) : Conductor ID: %d ", uid)

	// 2. Orchestra ID from URL param
	idParam := c.Param("id")
	parsedOrchestraID, err := strconv.ParseUint(idParam, 10, 32)
	if err != nil {
		responses.FAIL(c, http.StatusBadRequest, apperrors.ErrOrchestraInvalidID)
		return
	}
	orchestraID := uint32(parsedOrchestraID)
	logger.Orchestra.Debug("(Controller AddMember) : Orchestra Target ID: %d", orchestraID)

	// 3. Target member ID from request body
	// an invalid JSON body or an incorrect data type (e.g. "" instead of a number),
	// a missing or null value for user_id (0).
	var req forms.AddMemberRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		logger.Orchestra.Debug("(Controller AddMember) JSON bind error: %v", err)
		responses.FAIL(c, http.StatusBadRequest, apperrors.ErrOrchestraInvalidRequest)
		return
	}

	if req.MemberID == 0 {
		responses.FAIL(c, http.StatusBadRequest, apperrors.ErrOrchestraMandatory)
		return
	}

	logger.Orchestra.Info("(Controller AddMember) : Conductor ID: %d | Orchestra Target ID:  %d | User To Add to the Orchestra %d",
		uid, orchestraID, req.MemberID)

	// 4. Service call
	orchestra, alreadyExists, err := ctrl.service.AddMember(uid, userRole, orchestraID, req.MemberID)
	if err != nil {
		logger.Orchestra.Error("(AddMember Controller) Error returned by service Orchestra: %v", err)
		switch err {
		case apperrors.ErrOrchestraNotFound, apperrors.ErrUserNotFound:
			responses.FAIL(c, http.StatusNotFound, err)
		case apperrors.ErrUserMustBeConductor, apperrors.ErrAccessForbidden:
			responses.FAIL(c, http.StatusForbidden, err)
		case apperrors.ErrOrchestraInvalidID, apperrors.ErrInvalidRequest:
			responses.FAIL(c, http.StatusBadRequest, err)
		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	// 5. Response
	message := "Member added to orchestra successfully"
	if alreadyExists {
		message = "Member already exists in orchestra"
	}

	response := dto.AddMemberResponse{
		Message: message,
		Id:      orchestra.ID,
	}
	responses.SUCCESS(c, http.StatusOK, response)
}

// GetOrchestrasPage returns the orchestras for conductor (user)
// with optional pagination and "orchestra name" (name)
// and "member_id" filtering.
//
// A conductor can be of charge of several orchestras
//   - name : allows to filter on an orchestra name
//   - member_id : allows to know if member_id belong to one of its orchestra
//
// For example will return that member_id=14 belong to conductor orchestra :
//   - Hard Rock Band The ThunderSplash
//   - Jazz Band Budapest
func (ctrl *OrchestraController) GetOrchestrasPage(c *gin.Context) {
	uid := c.GetUint32("user_id")

	isDemo := false

	// Be care Gin does not check that the parameters received in the URL correspond
	// exclusively to the fields declared in your structure.
	// conversion of HTTP parameters to Go structure
	var form forms.GetOrchestrasPageRequest
	if err := c.ShouldBindQuery(&form); err != nil {
		responses.FAIL(c, http.StatusBadRequest, err)
		return
	}

	// - %v : displays the values of the structure.
	// - %+v : displays the values alongside the field names.
	// logger.Orchestra.Info("(Controller GetOrchestrasPage) form : %+v", form)

	logger.Orchestra.Debug("(Controller GetOrchestrasPage) user_id =%d:", uid)
	if form.Name != nil {
		logger.Orchestra.Debug("   Search: %s", *form.Name)
	}
	if form.MemberID != nil {
		logger.Orchestra.Debug("   Member Id: %d", *form.MemberID)
	}
	logger.Orchestra.Debug("   (IsDemo =%t ) | Page: %d | PageSize: %d | SortBy: %s | SearchMode :%s",
		isDemo, form.Page, form.Limit, form.SortBy, form.SearchMode)

	// 3. Validation
	if err := form.ValidateForm(); err != nil {
		responses.FAIL(c, http.StatusBadRequest, err)
		return
	}

	pagination, err := ctrl.service.GetOrchestrasPage(uid, isDemo, form)
	if err != nil {
		switch err {
		case apperrors.ErrOrchestraNotFound, apperrors.ErrUserNotFound:
			responses.FAIL(c, http.StatusNotFound, err)
		case apperrors.ErrUserMustBeConductor, apperrors.ErrAccessForbidden:
			responses.FAIL(c, http.StatusForbidden, err)
		case apperrors.ErrOrchestraInvalidID, apperrors.ErrInvalidRequest:
			responses.FAIL(c, http.StatusBadRequest, err)
		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	// Pagination.Rows is stored as interface{} because the same Pagination
	// structure is reused for different entities (user, scores, orchestras, ...).
	// The "ok" value prevents a panic if Rows contains an unexpected type.
	// Cast to Orchestra
	var orchestras []*models.Orchestra
	var ok bool
	orchestras, ok = pagination.Rows.([]*models.Orchestra)
	if !ok {
		responses.FAIL(c, http.StatusInternalServerError, fmt.Errorf("invalid orchestras type"))
		return
	}

	message := "orchestras retrieved successfully"

	if pagination.TotalRows == 0 {
		switch {
		case form.Name != nil && pagination.SearchMode == "exact":
			message = fmt.Sprintf(
				"no orchestra found with exact name: %s",
				*form.Name,
			)

		case form.Name != nil:
			message = fmt.Sprintf(
				"no orchestras found for search: %s",
				*form.Name,
			)

		default:
			message = "no orchestras found"
		}
	}

	response := dto.GetOrchestrasPageResponse{
		Message:    message,
		Page:       pagination.Page,
		Limit:      pagination.Limit,
		TotalRows:  pagination.TotalRows,
		TotalPages: pagination.TotalPages,
		Orchestras: dto.ToOrchestrasPublicResponse(orchestras),
	}

	responses.SUCCESS(c, http.StatusOK, response)

}

// GetDemoOrchestrasPage fetches a paginated list of orchestras with optional search filters
func (ctrl *OrchestraController) GetDemoOrchestrasPage(c *gin.Context) {
	//uid := config.IDConductorDemo
	uid := config.IDUserDemo
	isDemo := true

	// Be care Gin does not check that the parameters received in the URL correspond
	// exclusively to the fields declared in your structure.
	// conversion of HTTP parameters to Go structure
	var form forms.GetOrchestrasPageRequest
	if err := c.ShouldBindQuery(&form); err != nil {
		responses.FAIL(c, http.StatusBadRequest, err)
		return
	}

	// - %v : displays the values of the structure.
	// - %+v : displays the values alongside the field names.
	//logger.Orchestra.Info("(Controller GetDemoOrchestrasPage) form : %+v", form)

	logger.Orchestra.Info("(Controller GetDemoOrchestrasPage) user_id =%d:", uid)
	if form.Name != nil {
		logger.Orchestra.Debug("   Search: %s", *form.Name)
	}
	if form.MemberID != nil {
		logger.Orchestra.Debug("   Search: %d", *form.MemberID)
	}
	logger.Orchestra.Debug("   (IsDemo =%t ) | Page: %d | PageSize: %d | SortBy: %s | SearchMode :%s",
		isDemo, form.Page, form.Limit, form.SortBy, form.SearchMode)

	// 3. Validation
	if err := form.ValidateForm(); err != nil {
		responses.FAIL(c, http.StatusBadRequest, err)
		return
	}

	pagination, err := ctrl.service.GetOrchestrasPage(uid, isDemo, form)
	if err != nil {
		responses.FAIL(c, http.StatusInternalServerError, err)
		return
	}

	// Pagination.Rows is stored as interface{} because the same Pagination
	// structure is reused for different entities (user, scores, orchestras, ...).
	// The "ok" value prevents a panic if Rows contains an unexpected type.
	// Cast to Orchestra
	var orchestras []*models.Orchestra
	var ok bool
	orchestras, ok = pagination.Rows.([]*models.Orchestra)
	if !ok {
		responses.FAIL(c, http.StatusInternalServerError, fmt.Errorf("invalid orchestras type"))
		return
	}

	message := "orchestras retrieved successfully"

	if pagination.TotalRows == 0 {
		switch {
		case form.Name != nil && pagination.SearchMode == "exact":
			message = fmt.Sprintf(
				"no orchestra found with exact name: %s",
				*form.Name,
			)

		case form.Name != nil:
			message = fmt.Sprintf(
				"no orchestras found for search: %s",
				*form.Name,
			)

		default:
			message = "no orchestras found"
		}
	}

	response := dto.GetOrchestrasPageResponse{
		Message:    message,
		Page:       pagination.Page,
		Limit:      pagination.Limit,
		TotalRows:  pagination.TotalRows,
		TotalPages: pagination.TotalPages,
		Orchestras: dto.ToOrchestrasPublicResponse(orchestras),
	}

	responses.SUCCESS(c, http.StatusOK, response)

}

// GetOrchestraMembersPage fetches a paginated list of
// Members for an orchestras with optional search filters
// Example : for logged conductor1, will fetches
// List of members for Conductor1
// orchestra_id, member_id
func (ctrl *OrchestraController) GetOrchestraMembersPage(c *gin.Context) {
	uid := c.GetUint32("user_id")
	isDemo := false

	var form forms.GetOrchestraMembersPageRequest
	if err := c.ShouldBindQuery(&form); err != nil {
		responses.FAIL(c, http.StatusBadRequest, err)
		return
	}

	logger.Orchestra.Debug("(Controller GetOrchestraMembersPage) user_id =%d:", uid)
	if form.OrchestraID != nil {
		logger.Orchestra.Debug("   Search (OrchestraID): %d", *form.OrchestraID)
	}
	if form.MemberID != nil {
		logger.Orchestra.Debug("   Member Id: %d", *form.MemberID)
	}
	logger.Orchestra.Debug("   (IsDemo =%t ) | Page: %d | PageSize: %d | SortBy: %s | SearchMode :%s",
		isDemo, form.Page, form.Limit, form.SortBy, form.SearchMode)

	// 3. Pagination
	pagination, err := ctrl.service.GetOrchestraMembersPage(uid, isDemo, form)
	if err != nil {
		switch {
		case errors.Is(err, apperrors.ErrOrchestraInvalidID):
			responses.FAIL(c, http.StatusBadRequest, err)
		case errors.Is(err, apperrors.ErrUserMustBeConductor), errors.Is(err, apperrors.ErrAccessForbidden):
			responses.FAIL(c, http.StatusForbidden, err)
		case errors.Is(err, apperrors.ErrOrchestraNotFound), errors.Is(err, apperrors.ErrUserNotFound):
			responses.FAIL(c, http.StatusNotFound, err)
		default:
			logger.Orchestra.Error("(Controller GetOrchestraMembersPage) service error: %v", err)
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}
	// Pagination.Rows is stored as interface{} because the same Pagination
	// structure is reused for different entities (user, scores, orchestras, ...).
	// The "ok" value prevents a panic if Rows contains an unexpected type.

	// Cast to User
	var users []*models.User
	var ok bool
	users, ok = pagination.Rows.([]*models.User)
	if !ok {
		responses.FAIL(c, http.StatusInternalServerError, fmt.Errorf("invalid users type"))
		return
	}

	message := fmt.Sprintf("orchestra %d - user(s) retrieved successfully ", *form.OrchestraID)

	if pagination.TotalRows == 0 {
		message = "no users found"
	}

	response := dto.GetUsersPageResponse{
		Message:    message,
		Page:       pagination.Page,
		Limit:      pagination.Limit,
		TotalRows:  pagination.TotalRows,
		TotalPages: pagination.TotalPages,
		Users:      dto.ToUsersPublicResponse(users),
	}

	responses.SUCCESS(c, http.StatusOK, response)

}

// GetOrchestraMembersAvatar :
// Fetches for the logged conductor, the Avatar's (blob) file
// of one of its member : referencing by member_id
// member_id must belong to the orchestra of the conductor
func (ctrl *OrchestraController) GetOrchestraMembersAvatar(c *gin.Context) {
	// For the same route we can have different Avatar
	// This is the reason that we have to avoid to store the picture in the cache !
	c.Header("Vary", "Authorization")
	c.Header("Cache-Control", "private, no-store")

	callerID := c.GetUint32("user_id")
	isDemo := false

	orchestraID, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil || orchestraID == 0 {
		responses.FAIL(c, http.StatusBadRequest, fmt.Errorf("invalid orchestra id"))
		return
	}

	memberID, err := strconv.ParseUint(c.Param("member_id"), 10, 32)
	if err != nil || memberID == 0 {
		responses.FAIL(c, http.StatusBadRequest, fmt.Errorf("invalid member id"))
		return
	}

	file, err := ctrl.service.MemberAvatarFile(callerID, uint32(orchestraID), uint32(memberID), isDemo)
	if err != nil {
		if errors.Is(err, apperrors.ErrUserMustBeConductor) {
			responses.FAIL(c, http.StatusForbidden, err)
			return
		}
		if errors.Is(err, apperrors.ErrOrchestraNotFound) || errors.Is(err, apperrors.ErrUserNotFound) {
			responses.FAIL(c, http.StatusNotFound, err)
			return
		}
		responses.FAIL(c, http.StatusInternalServerError, err)
		return
	}

	c.File(file)
}

// GetOrchestra returns for conductor,
// only one orchestra based on the orchestra's id (/:id)
//
// For example : for the logged conductor, will return orchestra :
//   - Jazz Band Budapest
func (ctrl *OrchestraController) GetOrchestra(c *gin.Context) {

	idParam := c.Param("id")
	orchestrasID, err := strconv.ParseUint(idParam, 10, 32)
	if err != nil {
		responses.FAIL(c, http.StatusBadRequest, apperrors.ErrOrchestraInvalidID)
		return
	}

	orchestra, err := ctrl.service.GetOrchestra(uint32(orchestrasID), false)
	if err != nil {
		switch err {
		case apperrors.ErrOrchestraNotFound:
			responses.FAIL(c, http.StatusNotFound, err)
		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	response := dto.GetOrchestraResponse{
		Message:   "Orchestra retrieved successfully",
		Orchestra: dto.ToOrchestraPublicResponse(orchestra),
	}

	responses.SUCCESS(c, http.StatusOK, response)

}

// GetOrchestraConductor returns for any user (logged) belonging to orchestra's id (/:id)
// the conductor (user) profile information
func (ctrl *OrchestraController) GetOrchestraConductor(c *gin.Context) {
	uid := c.GetUint32("user_id")
	isDemo := false
	idParam := c.Param("id")

	orchestrasID, err := strconv.ParseUint(idParam, 10, 32)
	if err != nil {
		responses.FAIL(c, http.StatusBadRequest, apperrors.ErrOrchestraInvalidID)
		return
	}

	conductorProfile, err := ctrl.service.GetOrchestraConductor(uid, uint32(orchestrasID), isDemo)
	if err != nil {
		switch err {
		case apperrors.ErrOrchestraNotFound:
			responses.FAIL(c, http.StatusNotFound, err)
		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	response := dto.ProfileUserResponse{
		Message: fmt.Sprintf("Get Conductor for Orchestra %d of UserID %d", orchestrasID, uid),
		User:    dto.ToUserPublicResponse(conductorProfile),
	}

	responses.SUCCESS(c, http.StatusOK, response)

}

// GetOrchestraConductorsAvatar
// Fetches for the logged user, the conductor avatar (blob) file
// referenced by the id = orchestra id
func (ctrl *OrchestraController) GetOrchestraConductorsAvatar(c *gin.Context) {
	// For the same route we can have different Avatar
	// This is the reason that we have to avoid to store the picture in the cache !
	c.Header("Vary", "Authorization")
	c.Header("Cache-Control", "private, no-store")

	callerID := c.GetUint32("user_id")
	isDemo := false

	orchestraID, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil || orchestraID == 0 {
		responses.FAIL(c, http.StatusBadRequest, fmt.Errorf("invalid orchestra id"))
		return
	}

	file, err := ctrl.service.ConductorAvatarFile(callerID, uint32(orchestraID), isDemo)
	if err != nil {
		if errors.Is(err, apperrors.ErrUserMustBeConductor) {
			responses.FAIL(c, http.StatusForbidden, err)
			return
		}
		if errors.Is(err, apperrors.ErrOrchestraNotFound) || errors.Is(err, apperrors.ErrUserNotFound) {
			responses.FAIL(c, http.StatusNotFound, err)
			return
		}
		responses.FAIL(c, http.StatusInternalServerError, err)
		return
	}

	c.File(file)
}

// GetDemoOrchestraConductor returns for any user (logged) belonging to orchestra's id (/:id)
// the conductor (user) profile information
func (ctrl *OrchestraController) GetDemoOrchestraConductor(c *gin.Context) {
	uid := config.IDUserDemo
	isDemo := true
	idParam := c.Param("id")

	orchestrasID, err := strconv.ParseUint(idParam, 10, 32)
	if err != nil {
		responses.FAIL(c, http.StatusBadRequest, apperrors.ErrOrchestraInvalidID)
		return
	}

	conductorProfile, err := ctrl.service.GetOrchestraConductor(uid, uint32(orchestrasID), isDemo)
	if err != nil {
		switch err {
		case apperrors.ErrOrchestraNotFound:
			responses.FAIL(c, http.StatusNotFound, err)
		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	response := dto.ProfileUserResponse{
		Message: fmt.Sprintf("Get Conductor for Orchestra %d of UserID %d", orchestrasID, uid),
		User:    dto.ToUserPublicResponse(conductorProfile),
	}

	responses.SUCCESS(c, http.StatusOK, response)

}

func (ctrl *OrchestraController) GetDemoOrchestraConductorsAvatar(c *gin.Context) {
	c.Header("Vary", "Authorization")
	c.Header("Cache-Control", "private, no-store")
	c.Status(http.StatusNoContent)
}
