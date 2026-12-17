// cspell:ignore GORM
package models

// ===============================================================================================
// Layer              | Component      | Business Role
// -------------------|----------------|----------------------------------------------------------
// PERSISTENCE        | models/        | Handles database operations only (SQL via GORM).
// ===============================================================================================

// Repository / Model design rule:
// - Use a package-level function when querying or operating across the table
//   without relying on a specific entity instance (e.g., ExistsByName(db, name)).
// - Use a pointer receiver method when acting on or using the state of a
//   specific entity instance (e.g., (c *Composer) Delete(db) using c.ID).

import (
	"backend/infrastructure/logger"
	"time"

	"gorm.io/gorm"
)

// See: https://gorm.io/docs/models.html
// Composer represents a music composer stored in the database.
//
// Notes:
// - GORM tags (gorm:"...") define database schema and constraints.
// - JSON tags (json:"...") define API serialization.
//
// File Storage:
// - Picture stores the relative file path to the composer's image.
//
// uniqueIndex struct tag creates a unique database index on
// a column so duplicate values aren't allowed.

// Timestamps:
// - CreatedAt is set on insert.
// - UpdatedAt is set on insert and updated on each modification.
// Gorm will rename the database composers
type Composer struct {
	ID          uint32    `gorm:"primaryKey;autoIncrement" json:"id"`
	Name        string    `gorm:"size:255;not null" json:"name"`
	SafeName    string    `gorm:"size:255;uniqueIndex" json:"safe_name"`
	Picture     string    `gorm:"column:thumbnail_path;not null" json:"picture"`
	ExternalURL string    `gorm:"size:255" json:"external_url"`
	Epoch       string    `gorm:"size:255" json:"epoch"`
	IsVerified  bool      `gorm:"default:false" json:"is_verified"`
	IsDemo      bool      `gorm:"default:false" json:"is_demo"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

// Create inserts a new composer record into the database.
// GORM automatically sets CreatedAt and UpdatedAt.
func (c *Composer) Create(db *gorm.DB) error {
	return db.Create(c).Error
}

// Update performs a full update using db.Save().
//
// WARNING:
// - All fields are overwritten, including zero values.
// - The struct must be fully loaded beforehand.
func (c *Composer) Update(db *gorm.DB) error {
	return db.Save(c).Error
}

// Delete permanently removes the composer from the database.
// Uses Unscoped() to bypass soft delete if enabled.
// Returns the number of affected rows.
func (c *Composer) Delete(db *gorm.DB) (int64, error) {
	result := db.Unscoped().Delete(c)
	return result.RowsAffected, result.Error
}

// ExistsByName checks whether a Composer exists with the given SafeName.
// Returns true if found, false otherwise.
func ExistsByName(db *gorm.DB, name string) (bool, error) {
	var count int64
	err := db.Model(&Composer{}).Where("(name LIKE ? OR safe_name LIKE ?)", name, name).Count(&count).Error
	return count > 0, err
}

// List retrieves composers with pagination and optional search filtering.
//
// Filters:
// - search: matches name or safe name
func (c *Composer) List(
	db *gorm.DB,
	userId uint32,
	pagination *Pagination,
	search *string,
	isVerified *bool,
	isUsed *bool,
	isDemo bool,
) (*Pagination, error) {
	var composers []*Composer
	// Base query
	query := db.Model(&Composer{})

	// Sort and searchMode used
	sort := pagination.Sort
	searchMode := pagination.SearchMode

	logger.DB.Info("sort %s ", sort)

	// Search filter
	var searchTerm string
	if search != nil && *search != "" {
		logger.DB.Info("search %s SearchMode %s", *search, searchMode)
		// 		% is a wildcard SQL used by LIKE --> no exact search !
		switch searchMode {
		case "contains":
			searchTerm = "%" + *search + "%"
		case "startsWith":
			searchTerm = *search + "%"
		case "exact":
			searchTerm = *search
		default:
			searchTerm = "%" + *search + "%"
		}
		query = query.Where("(name LIKE ? OR safe_name LIKE ?)", searchTerm, searchTerm)
	}

	// The JOIN is specifically used to include the ‘scores’ table in the query:
	// The JOIN operation potentially produces:
	// Beethoven - Beethoven - Beethoven ... Mozart - Mozart ...
	// DISTINCT transforms this into:
	// Beethoven - Mozart - Chopin
	if isUsed != nil && *isUsed {
		query = query.
			Joins("JOIN scores ON scores.composer_id = composers.id").
			Where("scores.user_id = ?", userId).
			Distinct("composers.*")
	}

	query = query.Where("composers.is_demo = ?", isDemo)

	if isVerified != nil {
		query = query.Where("composers.is_verified = ?", *isVerified)
	}
	// Execute query with pagination
	// Scopes can accept several functions see: https://gorm.io/docs/scopes.html
	err := query.
		//Debug().
		Scopes(paginate(pagination, query, sort, "composers")).Find(&composers).Error
	if err != nil {
		return nil, err
	}

	pagination.Rows = composers
	return pagination, nil
}

// FindComposerByID retrieves a composer by its unique identifier.
func FindComposerByID(db *gorm.DB, id uint, isDemo bool) (*Composer, error) {

	// Base query
	query := db.Model(&Composer{})

	// If we are in demo mode, we hide the non demo elements
	if isDemo {
		query = query.Where("is_demo = ?", true)
	}

	var composer Composer
	err := query.First(&composer, id).Error
	if err != nil {
		return nil, err
	}
	return &composer, err
}

// FindComposerBySafeName retrieves a composer by its safeName
func FindComposerBySafeName(db *gorm.DB, safeName string, isDemo bool) (*Composer, error) {

	// Base query
	query := db.Model(&Composer{})

	// If we are in demo mode, we hide the non demo elements
	if isDemo {
		query = query.Where("is_demo = ?", true)
	}

	// 1. Try to find existing composer

	var composer Composer
	err := db.Where("safe_name = ?", safeName).First(&composer).Error
	return &composer, err
}
