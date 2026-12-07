package controllers

import (
	"backend/infrastructure/logger"
	"backend/internal/apperrors"
	"backend/internal/dto"
	"backend/internal/forms"
	"backend/internal/services"
	"backend/pkg/responses"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

// We create a struct for the controller that contains its dependencies (services)
type OrchestraController struct {
	so *services.OrchestraService
}

func NewOrchestraController(s *services.OrchestraService) *OrchestraController {
	return &OrchestraController{so: s}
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
	orchestraCreated, err := ctrl.so.CreateOrchestra(uid, userRole, form)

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
	updatedOrchestra, err := ctrl.so.AddMember(uid, userRole, orchestraID, req.MemberID)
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
	response := dto.AddMemberResponse{
		Message: "Member added to orchestra successfully",
		Id:      updatedOrchestra.ID,
	}
	responses.SUCCESS(c, http.StatusOK, response)
}
