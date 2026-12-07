package dto

type CreateOrchestraResponse struct {
	Message string `json:"message"`
	Id      uint32 `json:"id"`
}

type AddMemberResponse struct {
	Message string `json:"message"`
	Id      uint32 `json:"id"`
}
