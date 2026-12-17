//cspell:ignore gonic
package controllers

// ===============================================================================================
// Layer              | Component      | Responsibility
// -------------------|----------------|----------------------------------------------------------
// TRANSPORT          | controllers/   | 1. Handle HTTP requests (JSON, form-data, params)
//                    |                | 2. Delegate validation to forms layer
//                    |                | 3. Call services for business logic
//                    |                | 4. Format HTTP responses
//
// RULES:
// - No business logic here
// - No direct database access
// - Controllers must remain thin and orchestration-only
// ===============================================================================================

import (
	"errors"
	"fmt"
	"net/http"
	"strconv"

	"backend/infrastructure/config"
	"backend/infrastructure/logger"
	"backend/internal/apperrors"
	"backend/internal/dto"
	"backend/internal/forms"
	"backend/internal/models"
	"backend/internal/services"
	"backend/pkg/responses"

	"github.com/gin-gonic/gin"
)

// We create a struct for the controller that contains its dependencies (services)
type ComposerController struct {
	service *services.ComposerService
}

func NewComposerController(s *services.ComposerService) *ComposerController {
	return &ComposerController{service: s}
}

// CreateComposer handles creating a new music composer
func (ctrl *ComposerController) CreateComposer(c *gin.Context) {
	// 1. User context
	uid := c.GetUint32("user_id")
	userRole := c.GetInt("user_role")

	logger.Composer.Debug("(CreateComposer) Request by User ID: %d with User Role: %d\n", uid, userRole)

	// 2. Form binding
	var form forms.CreateComposerRequest
	if err := c.ShouldBind(&form); err != nil {
		responses.FAIL(c, http.StatusBadRequest, err)
		return
	}

	// 3. Validation
	if err := form.ValidateForm(); err != nil {
		responses.FAIL(c, http.StatusBadRequest, err)
		return
	}

	// 4. Service call (passing file handle to service)
	composerCreated, err := ctrl.service.CreateComposer(uid, userRole, form)
	if err != nil {
		logger.Composer.Error("(CreateComposer Controller) Error returned by service: %v", err)
		switch err {
		case apperrors.ErrComposerAlreadyExists:
			responses.FAIL(c, http.StatusConflict, err) // 409
		case apperrors.ErrAccessForbidden:
			responses.FAIL(c, http.StatusForbidden, err) // 403
		case apperrors.ErrImageFormatInvalid:
			responses.FAIL(c, http.StatusBadRequest, err) // 400
		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	// 5. Response
	response := dto.CreateComposerResponse{
		Message: "Composer created successfully",
		Id:      composerCreated.ID,
	}
	responses.SUCCESS(c, http.StatusCreated, response)
}

// GetComposersPage fetches a paginated list of composers with optional search filters
func (ctrl *ComposerController) GetComposersPage(c *gin.Context) {
	uid := c.GetUint32("user_id")

	isDemo := false

	var form forms.GetComposersPageRequest
	if err := c.ShouldBindQuery(&form); err != nil {
		responses.FAIL(c, http.StatusBadRequest, err)
		return
	}

	// logger.Composer.Info("(Controller GetComposersPage) user_id =%d:", uid)
	// form.IsVerified or form.name can be nil !
	//logger.Composer.Info("(Controller GetComposersPage) :")
	//if form.Name != nil {
	//	logger.Composer.Info("   Search: %s", *form.Name)
	//}
	//if form.IsVerified != nil {
	//	logger.Composer.Info("   IsVerified = %t ", *form.IsVerified)
	//}
	//logger.Composer.Info("   (IsDemo =%t ) | Page: %d | PageSize: %d | SortBy: %s | SearchMode :%s",
	//	isDemo, form.Page, form.Limit, form.SortBy, form.SearchMode)

	pagination, err := ctrl.service.GetComposersPage(uid, isDemo, form)
	if err != nil {
		responses.FAIL(c, http.StatusInternalServerError, err)
		return
	}

	// Pagination.Rows is stored as interface{} because the same Pagination
	// structure is reused for different entities (composers, scores, composers, ...).
	// The "ok" value prevents a panic if Rows contains an unexpected type.
	// Cast to Composer
	var composers []*models.Composer
	var ok bool
	composers, ok = pagination.Rows.([]*models.Composer)
	if !ok {
		responses.FAIL(c, http.StatusInternalServerError, fmt.Errorf("invalid composers type"))
		return
	}

	message := "composers retrieved successfully"

	if pagination.TotalRows == 0 {
		switch {
		case form.Name != nil && pagination.SearchMode == "exact":
			message = fmt.Sprintf(
				"no composer found with exact name: %s",
				*form.Name,
			)

		case form.Name != nil:
			message = fmt.Sprintf(
				"no composers found for search: %s",
				*form.Name,
			)

		default:
			message = "no composers found"
		}
	}

	response := dto.GetComposersPageResponse{
		Message:    message,
		Page:       pagination.Page,
		Limit:      pagination.Limit,
		TotalRows:  pagination.TotalRows,
		TotalPages: pagination.TotalPages,
		Composers:  dto.ToComposersPublicResponse(composers),
	}

	responses.SUCCESS(c, http.StatusOK, response)

}

// Merge Composer from source to target in all the scores
// --> Replace composers in the scores then delete Composers
func (ctrl *ComposerController) MergeComposers(c *gin.Context) {
	uid := c.GetUint32("user_id")
	userRole := c.GetInt("user_role")

	var form forms.GetComposersMergeRequest
	if err := c.ShouldBindJSON(&form); err != nil {
		responses.FAIL(c, http.StatusBadRequest, err)
		return
	}

	logger.Composer.Debug("(Controller MergeComposers) : User: %d with role : %d will merge Composer ID %d to %d| ",
		uid, userRole, form.SourceID, form.TargetID)

	err := ctrl.service.MergeComposers(uid, userRole, form.SourceID, form.TargetID)
	if err != nil {
		switch err {
		case apperrors.ErrComposerMerging:
			responses.FAIL(c, http.StatusBadRequest, err)
		case apperrors.ErrComposerNotFound:
			responses.FAIL(c, http.StatusNotFound, err)
		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	responses.SUCCESS(c, http.StatusOK, gin.H{"message": "Composer merging successfully"})

}

// GetDemoComposersPage fetches a paginated list of composers with optional search filters
func (ctrl *ComposerController) GetDemoComposersPage(c *gin.Context) {
	isDemo := true
	uid := config.IDUserDemo

	var form forms.GetComposersPageRequest

	if err := c.ShouldBindQuery(&form); err != nil {
		responses.FAIL(c, http.StatusBadRequest, err)
		return
	}

	logger.Composer.Debug("(Controller GetDemoComposersPage) user_id =%d:", uid)
	if form.Name != nil {
		logger.Composer.Debug("   Name: %s", *form.Name)
	}
	if form.IsVerified != nil {
		logger.Composer.Debug("   IsVerified: %t", *form.IsVerified)
	}
	if form.Used != nil {
		logger.Composer.Debug("   Used: %t", *form.Used)
	}

	logger.Composer.Debug("   (IsDemo =%t ) | Page: %d | PageSize: %d | SortBy: %s | SearchMode :%s",
		isDemo, form.Page, form.Limit, form.SortBy, form.SearchMode)

	pagination, err := ctrl.service.GetComposersPage(uid, isDemo, form)
	if err != nil {
		responses.FAIL(c, http.StatusInternalServerError, err)
		return
	}

	var composers []*models.Composer
	var ok bool
	composers, ok = pagination.Rows.([]*models.Composer)
	if !ok {
		responses.FAIL(c, http.StatusInternalServerError, fmt.Errorf("invalid composers type"))
		return
	}

	message := "composers retrieved successfully"

	if pagination.TotalRows == 0 {
		switch {
		case form.Name != nil && pagination.SearchMode == "exact":
			message = fmt.Sprintf(
				"no composer found with exact name: %s",
				*form.Name,
			)

		case form.Name != nil:
			message = fmt.Sprintf(
				"no composers found for search: %s",
				*form.Name,
			)

		default:
			message = "no composers found"
		}
	}

	response := dto.GetComposersPageResponse{
		Message:    message,
		Page:       pagination.Page,
		Limit:      pagination.Limit,
		TotalRows:  pagination.TotalRows,
		TotalPages: pagination.TotalPages,
		Composers:  dto.ToComposersPublicResponse(composers),
	}

	responses.SUCCESS(c, http.StatusOK, response)

}

// GetComposer retrieves detailed information for a single composer
func (ctrl *ComposerController) GetComposer(c *gin.Context) {

	idParam := c.Param("id")
	cid, err := strconv.ParseUint(idParam, 10, 32)
	if err != nil {
		responses.FAIL(c, http.StatusBadRequest, apperrors.ErrComposerInvalidID)
		return
	}

	composer, err := ctrl.service.GetComposer(uint(cid), false)
	if err != nil {
		switch err {
		case apperrors.ErrComposerNotFound:
			responses.FAIL(c, http.StatusNotFound, err)
		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	response := dto.GetComposerResponse{
		Message:  "Composer retrieved successfully",
		Composer: dto.ToComposerPublicResponse(composer),
	}

	responses.SUCCESS(c, http.StatusOK, response)

}

// GetDemoComposer retrieves detailed information for a single composer
func (ctrl *ComposerController) GetDemoComposer(c *gin.Context) {

	idParam := c.Param("id")
	cid, err := strconv.ParseUint(idParam, 10, 32)
	if err != nil {
		responses.FAIL(c, http.StatusBadRequest, apperrors.ErrComposerInvalidID)
		return
	}

	composer, err := ctrl.service.GetComposer(uint(cid), true)
	if err != nil {
		switch err {
		case apperrors.ErrComposerNotFound:
			responses.FAIL(c, http.StatusNotFound, err)
		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	response := dto.GetComposerResponse{
		Message:  "Composer retrieved successfully",
		Composer: dto.ToComposerPublicResponse(composer),
	}

	responses.SUCCESS(c, http.StatusOK, response)

}

// UpdateComposer updates an existing composer (metadata and optional file)
func (ctrl *ComposerController) UpdateComposer(c *gin.Context) {
	uid := c.GetUint32("user_id")
	userRole := c.GetInt("user_role")

	// 1. Retrieve and validate ID from URL
	idParam := c.Param("id")
	cid, err := strconv.ParseUint(idParam, 10, 32)
	if err != nil {
		responses.FAIL(c, http.StatusBadRequest, errors.New("Composer ID must be a valid number"))
		return
	}

	// 2. Form binding (metadata + optional file)
	var form forms.UpdateComposerRequest
	if err := c.ShouldBind(&form); err != nil {
		responses.FAIL(c, http.StatusBadRequest, err)
		return
	}

	logger.Composer.Debug("(Controller UpdateComposer) : initiated by user %d - role %d for Composer ID %d", uid, userRole, cid)

	// Inspect only filename, size, and the first few bytes if a file was uploaded
	if form.File != nil {
		logger.Composer.Debug(
			"(Controller UpdateComposer) : uploaded file name=%q, size=%d bytes",
			form.File.Filename,
			form.File.Size,
		)
	}

	// 3. Service execution
	updatedComposer, err := ctrl.service.UpdateComposer(uid, userRole, uint(cid), form)
	if err != nil {
		switch {
		case errors.Is(err, apperrors.ErrComposerNotFound):
			responses.FAIL(c, http.StatusNotFound, err)
		case errors.Is(err, apperrors.ErrAccessForbidden):
			responses.FAIL(c, http.StatusForbidden, err)
		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	message := fmt.Sprintf("Composer %d updated successfully", updatedComposer.ID)

	response := dto.GetComposerResponse{
		Message:  message,
		Composer: dto.ToComposerPublicResponse(updatedComposer),
	}

	responses.SUCCESS(c, http.StatusOK, response)

}

// DeleteComposer handles the removal of a composer (database and file system)
// Access is restricted by ownership or admin privileges
func (ctrl *ComposerController) DeleteComposer(c *gin.Context) {
	uid := c.GetUint32("user_id")
	userRole := c.GetInt("user_role")

	// 1. Validate ID
	idParam := c.Param("id")
	cid, err := strconv.ParseUint(idParam, 10, 32)
	if err != nil {
		responses.FAIL(c, http.StatusBadRequest, errors.New("invalid ID"))
		return
	}

	// 2. Service execution
	err = ctrl.service.DeleteComposer(uid, uint(cid), userRole)
	if err != nil {
		switch {
		case errors.Is(err, apperrors.ErrFileDeletion):
			responses.SUCCESS(c, http.StatusOK, gin.H{
				"message": "Composer deleted, but some files could not be removed",
			})
		case errors.Is(err, apperrors.ErrFileNotFound):
			responses.SUCCESS(c, http.StatusOK, gin.H{
				"message": "Composer deleted, but some files were missing",
			})
		case errors.Is(err, apperrors.ErrComposerNotFound):
			responses.FAIL(c, http.StatusNotFound, err)
		case errors.Is(err, apperrors.ErrAccessForbidden):
			responses.FAIL(c, http.StatusForbidden, err)
		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	// 3. Success response
	responses.SUCCESS(c, http.StatusOK, gin.H{"message": "Composer deleted successfully"})
}

/*
We should not force the endpoint to return a JSON response.
When the file exists:
- HTTP 200 OK;
- the binary content of the image is sent;
- the browser receives the image data.
When the file no longer exists:
- HTTP 404 Not Found;
- Go returns a standard HTTP response;
- the content is not a JSON response.
*/
func (ctrl *ComposerController) GetComposerPicture(c *gin.Context) {
	// Vary: Authorization    Useful if the response actually depends on the authentication token.
	// Pragma: no-cache    Compatibility with legacy HTTP/1.0 caches.
	// Expires: 0    Compatibility with legacy caching mechanisms.
	c.Header("Vary", "Authorization")
	c.Header("Cache-Control", "private, no-store")
	c.Header("Pragma", "no-cache")
	c.Header("Expires", "0")

	isDemo := false
	cidString := c.Param("id")
	cid, err := strconv.ParseUint(cidString, 10, 32)
	if err != nil || cid <= 0 {
		responses.FAIL(c, http.StatusBadRequest, fmt.Errorf("invalid composer id"))
		return
	}

	logger.Composer.Info(
		"Origin=%q Authorization=%t",
		c.GetHeader("Origin"),
		c.GetHeader("Authorization") != "",
	)

	file, err := ctrl.service.ComposerPictureData(uint32(cid), isDemo)
	logger.Composer.Debug("(Ctrl-GetComposerPicture) ComposerPictureData : %s", file)
	if err != nil {
		switch {
		case errors.Is(err, apperrors.ErrComposerNotFound):
			responses.FAIL(c, http.StatusNotFound, err)

		case errors.Is(err, apperrors.ErrComposerPictureNotFound):
			responses.FAIL(c, http.StatusNotFound, err)

		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	c.File(file)
}

func (ctrl *ComposerController) GetComposerThumbnail(c *gin.Context) {
	// Vary: Authorization    Useful if the response actually depends on the authentication token.
	// Pragma: no-cache    Compatibility with legacy HTTP/1.0 caches.
	// Expires: 0    Compatibility with legacy caching mechanisms.
	c.Header("Vary", "Authorization")
	c.Header("Cache-Control", "private, no-store")
	c.Header("Pragma", "no-cache")
	c.Header("Expires", "0")

	logger.Composer.Debug("(Ctrl-GetComposerThumbnail) We stay in ")

	isDemo := false
	cidString := c.Param("id")
	cid, err := strconv.ParseUint(cidString, 10, 32)
	if err != nil || cid <= 0 {
		responses.FAIL(c, http.StatusBadRequest, fmt.Errorf("invalid composer id"))
		return
	}

	file, err := ctrl.service.ComposerThumbnailData(uint32(cid), isDemo)
	logger.Composer.Debug("(Ctrl-GetComposerThumbnail) ComposerThumbnailData : %s", file)
	if err != nil {
		switch {
		case errors.Is(err, apperrors.ErrComposerNotFound):
			responses.FAIL(c, http.StatusNotFound, err)

		case errors.Is(err, apperrors.ErrComposerPictureNotFound):
			responses.FAIL(c, http.StatusNotFound, err)

		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	c.File(file)
}

func (ctrl *ComposerController) GetDemoComposerPicture(c *gin.Context) {
	// Pragma: no-cache    Compatibility with legacy HTTP/1.0 caches.
	// Expires: 0    Compatibility with legacy caching mechanisms.
	c.Header("Cache-Control", "private, no-store")
	c.Header("Pragma", "no-cache")
	c.Header("Expires", "0")

	logger.Composer.Debug("(Ctrl-GetDemoComposerPicture) We stay in ")

	isDemo := true
	cidString := c.Param("id")
	cid, err := strconv.ParseUint(cidString, 10, 32)
	if err != nil || cid <= 0 {
		responses.FAIL(c, http.StatusBadRequest, fmt.Errorf("invalid composer id"))
		return
	}

	logger.Composer.Info(
		"Origin=%q Authorization=%t",
		c.GetHeader("Origin"),
		c.GetHeader("Authorization") != "",
	)

	file, err := ctrl.service.ComposerPictureData(uint32(cid), isDemo)
	logger.Composer.Debug("(Ctrl-GetDemoComposerPicture) ComposerPictureData : %s", file)
	if err != nil {
		switch {
		case errors.Is(err, apperrors.ErrComposerNotFound):
			responses.FAIL(c, http.StatusNotFound, err)

		case errors.Is(err, apperrors.ErrComposerPictureNotFound):
			responses.FAIL(c, http.StatusNotFound, err)

		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	c.File(file)
}

func (ctrl *ComposerController) GetDemoComposerThumbnail(c *gin.Context) {
	// Pragma: no-cache    Compatibility with legacy HTTP/1.0 caches.
	// Expires: 0    Compatibility with legacy caching mechanisms.
	c.Header("Cache-Control", "private, no-store")
	c.Header("Pragma", "no-cache")
	c.Header("Expires", "0")

	logger.Composer.Debug("(Ctrl-GetDemoComposerThumbnail) We stay in ")

	isDemo := true
	cidString := c.Param("id")
	cid, err := strconv.ParseUint(cidString, 10, 32)
	if err != nil || cid <= 0 {
		responses.FAIL(c, http.StatusBadRequest, fmt.Errorf("invalid composer id"))
		return
	}

	file, err := ctrl.service.ComposerThumbnailData(uint32(cid), isDemo)
	logger.Composer.Debug("(Ctrl-GetDemoComposerThumbnail) ComposerThumbnailData : %s", file)
	if err != nil {
		switch {
		case errors.Is(err, apperrors.ErrComposerNotFound):
			responses.FAIL(c, http.StatusNotFound, err)

		case errors.Is(err, apperrors.ErrComposerPictureNotFound):
			responses.FAIL(c, http.StatusNotFound, err)

		default:
			responses.FAIL(c, http.StatusInternalServerError, err)
		}
		return
	}

	c.File(file)
}
