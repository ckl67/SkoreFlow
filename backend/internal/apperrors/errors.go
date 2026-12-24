package apperrors

import (
	"errors"
)

// ===============================================================================================
// Layer               | Component      | Responsibility
// --------------------|----------------|----------------------------------------------------------
// APPLICATION ERRORS  | apperrors/     | Define application-specific error variables.
//                     |                | These errors can be used across the application for consistent error handling and messaging.
// ===============================================================================================

//
// ERROR STRATEGY:
//
// - Define common application errors as package-level variables.
// - Use these errors in service and handler layers to provide consistent error responses.
// - Avoid defining business logic errors here; these should be defined in the service layer if needed.
//
// RULE:
// → Do not include HTTP status codes or response formatting here; this layer is only for error definitions.

var (
	// General
	ErrInvalidInput   = errors.New("Invalid Input")
	ErrInvalidRequest = errors.New("Invalid Request")

	// Database
	ErrDatabaseAccess = errors.New("Issue on Database Access")

	// Auth
	ErrAuthInvalidCredentials  = errors.New("Invalid Credential")
	ErrMissingToken            = errors.New("Missing Token")
	ErrAuthInvalidToken        = errors.New("Invalid Token")
	ErrAuthTokenExpired        = errors.New("Token Expired")
	ErrAuthTokenInvalidExpired = errors.New("Token Invalid or Expired")

	// User Login
	ErrUserEmailAlreadyUsed     = errors.New("email already in use")
	ErrUserUsernameAlreadyUsed  = errors.New("Username already in use")
	ErrUserNotVerified          = errors.New("User Not verified!")
	ErrUserNotFound             = errors.New("User Not Found")
	ErrUserAvatarFileNotFound   = errors.New("Avatar picture not found")
	ErrUserAvatarFileNotDeleted = errors.New("Avatar picture not deleted")
	ErrUserAvatarAlreadyDefault = errors.New("User Avatar already default")

	// User
	ErrUserInvalid         = errors.New("user invalid error")
	ErrInvalidPendingEmail = errors.New("user invalid pending email")

	// User Access
	ErrAccessForbidden       = errors.New("access forbidden")
	ErrSelfAccountProtection = errors.New("An admin cannot delete its own account")

	// User Orchestra
	ErrUserMustBeConductor = errors.New("User must have the right to control an Ochestra")

	// Orchestra
	ErrOrchestraNotFound                    = errors.New("Orchestra Not found")
	ErrOrchestraUserNotBelongingToOrchestra = errors.New("User Not belonging to Orchestra")
	ErrOrchestraNameMandatory               = errors.New("Orchestra must have a name")
	ErrOrchestraMandatory                   = errors.New("Orchestra parameters missing")
	ErrOrchestraAlreadyExists               = errors.New("Orchestra already exists")
	ErrOrchestraInvalidID                   = errors.New("Orchestra Invalid ID")
	ErrOrchestraInvalidRequest              = errors.New("Orchestra Invalid Request")

	// SMTP
	ErrSmtpNotConfigured = errors.New("smtp not configured")
	ErrSmtpFailed        = errors.New("smtp failed")

	// Score
	ErrScoreAlreadyExists     = errors.New("score already exists for this user and composer")
	ErrScoreInvalidID         = errors.New("invalid score ID")
	ErrScoreNotFound          = errors.New("score not found")
	ErrScoreThumbnail         = errors.New("score thumbnail issue")
	ErrScoreFileFormatInvalid = errors.New("score file format not allowed !")
	ErrScoreFileRequired      = errors.New("score file is required")

	// Other
	ErrInvalidDate = errors.New("invalid date format")

	// Composer
	ErrComposerMandatory       = errors.New("composer is mandatory !")
	ErrComposerInvalidID       = errors.New("invalid composer ID")
	ErrComposerDeletion        = errors.New("composer deletion issue")
	ErrComposerNotFound        = errors.New("composer not found")
	ErrComposerAlreadyExists   = errors.New("Composer already exists")
	ErrComposerCreation        = errors.New("Composer Error in Creation Process")
	ErrComposerMerging         = errors.New("Composer merging issue")
	ErrComposerThumbnail       = errors.New("Composer Thumbnail or Picture creation issue")
	ErrComposerPictureNotFound = errors.New("composer picture not found")

	// Image
	ErrImageFormatInvalid = errors.New("Image Format not allowed !")

	// File

	ErrFileDeletion = errors.New("failed to delete file(s)")
	ErrFileNotFound = errors.New("file not found")
	ErrFileTooLarge = errors.New("file too large")
	ErrDirCreation  = errors.New("Directory unable to create")
)
