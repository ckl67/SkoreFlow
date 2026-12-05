package dto

type LoginResponse struct {
	Message string             `json:"message"`
	Token   string             `json:"token"`
	User    UserPublicResponse `json:"user"`
}

type LogoutResponse struct {
	Message string `json:"message"`
}

// The fields which have the omitempty tag, means that
// they will be omitted from the JSON output if their
// values are the zero value of their respective types
// if Token = empty, nothing will be transmitted
type RegisterResponse struct {
	Message    string `json:"message"`
	IsVerified bool   `json:"isVerified"`
	Token      string `json:"token,omitempty"`
}

type ConfirmRegistrationResponse struct {
	Message    string `json:"message"`
	UserId     uint32 `json:"user_id"`
	IsVerified bool   `json:"isVerified"`
}

// The fields which have the omitempty tag, means that
// they will be omitted from the JSON output if their
// values are the zero value of their respective types
// if Token = empty, nothing will be transmitted
type ResendRegistrationResponse struct {
	Message string `json:"message"`
	Token   string `json:"token,omitempty"`
}

type ForgotPasswordResponse struct {
	Message string `json:"message"`
	Token   string `json:"token,omitempty"`
}

type ResetPasswordResponse struct {
	Message string `json:"message"`
	UserId  uint32 `json:"user_id"`
}
