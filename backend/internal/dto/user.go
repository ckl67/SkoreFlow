//cspell:words datatypes
package dto

import (
	"backend/infrastructure/config"
	"backend/internal/models"
	"encoding/json"

	"gorm.io/datatypes"
)

type UserPublicResponse struct {
	ID             uint32         `json:"id"`
	Username       string         `json:"username"`
	Email          string         `json:"email"`
	Avatar         string         `json:"avatar"`
	Role           int            `json:"role"`
	IsVerified     bool           `json:"isVerified"`
	CanBeConductor bool           `json:"canBeConductor"`
	Preferences    datatypes.JSON `json:"preferences"`
}

type ProfileUserResponse struct {
	Message string             `json:"message"`
	User    UserPublicResponse `json:"user"`
}

type UpdateMailResponse struct {
	Message      string `json:"message"`
	Email        string `json:"email"`
	PendingEmail string `json:"pending_email"`
	TokenEmail   string `json:"token_email,omitempty"`
}

// --------------------------------------------
type UserPreferencesResponse struct {
	DateFormat string `json:"dateFormat"`
	Theme      string `json:"theme"`
	PageSize   int    `json:"pageSize"`
	Language   string `json:"language"`
}

type UpdatePreferencesResponse struct {
	Message         string                  `json:"message"`
	UserPreferences UserPreferencesResponse `json:"userPreference"`
}

// ------------------------------------------

type GetPreferencesResponse struct {
	Message         string                  `json:"message"`
	UserPreferences UserPreferencesResponse `json:"userPreference"`
}

type ConfirmUpdateMailResponse struct {
	Message string `json:"message"`
	UserId  uint32 `json:"user_id"`
}

type UpdatePasswordResponse struct {
	Message string `json:"message"`
}

type DeleteAvatarResponse struct {
	Message string `json:"message"`
}

type AdminCreateUserResponse struct {
	Message string `json:"message"`
	UserId  uint32 `json:"user_id"`
}

type AdminGetUsersPageResponse struct {
	Message    string               `json:"message"`
	Page       int                  `json:"page"`
	Limit      int                  `json:"limit"`
	TotalRows  int64                `json:"total_rows"`
	TotalPages int                  `json:"total_pages"`
	Users      []UserPublicResponse `json:"users"`
}

type GetUsersPageResponse struct {
	Message    string               `json:"message"`
	Page       int                  `json:"page"`
	Limit      int                  `json:"limit"`
	TotalRows  int64                `json:"total_rows"`
	TotalPages int                  `json:"total_pages"`
	Users      []UserPublicResponse `json:"users"`
}

type AdminGetUserResponse struct {
	Message string             `json:"message"`
	User    UserPublicResponse `json:"user"`
}

type AdminUpdateUserResponse struct {
	Message string             `json:"message"`
	User    UserPublicResponse `json:"user"`
}

type AdminDeleteUserResponse struct {
	Message string `json:"message"`
}

// --------------------------------------------------------------------------
// Function
// --------------------------------------------------------------------------
func ToUserPublicResponse(user *models.User) UserPublicResponse {
	return UserPublicResponse{
		ID:             user.ID,
		Username:       user.Username,
		Email:          user.Email,
		Role:           user.Role,
		Avatar:         user.Avatar,
		IsVerified:     user.IsVerified,
		CanBeConductor: user.CanBeConductor,
		Preferences:    user.Preferences,
	}
}

func ToUsersPublicResponse(users []*models.User) []UserPublicResponse {
	result := make([]UserPublicResponse, len(users))

	for i, u := range users {
		result[i] = ToUserPublicResponse(u)
	}
	return result
}

// Read the JSON content of `user.Preferences`.
// Deserialize it into a Go structure.
// Handle cases where certain preferences are missing or invalid.
// Return a `UserPreferencesResponse` with default values.
func ToUserPreferencesResponse(user *models.User) UserPreferencesResponse {
	// Default preferences
	response := UserPreferencesResponse{
		DateFormat: config.DEF_DateFormat,
		Theme:      config.DEF_THEME,
		PageSize:   int(config.DEF_PageSize),
		Language:   config.DEF_Language,
	}

	if user == nil || len(user.Preferences) == 0 {
		return response
	}

	var preferences UserPreferencesResponse

	if err := json.Unmarshal(user.Preferences, &preferences); err != nil {
		return response
	}

	// Apply stored preferences when available
	if preferences.DateFormat != "" {
		response.DateFormat = preferences.DateFormat
	}

	if preferences.Theme != "" {
		response.Theme = preferences.Theme
	}

	if preferences.PageSize > 0 {
		response.PageSize = preferences.PageSize
	}

	if preferences.Language != "" {
		response.Language = preferences.Language
	}

	return response
}
