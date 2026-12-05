//cspell:words	 storagepath
package services

import (
	"backend/pkg/storagepath"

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
