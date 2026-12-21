package models

import (
	"backend/infrastructure/logger"
	"strings"
	"time"

	"gorm.io/gorm"
)

// Repository / Model design rule:
// - Use a package-level function when querying or operating across the table
//   without relying on a specific entity instance (e.g., ExistsByName(db, name)).
// - Use a pointer receiver method when acting on or using the state of a
//   specific entity instance (e.g., (c *Composer) Delete(db) using c.ID).

// ---------------------------------------------------------
// An orchestra may have several musicians (Users), and
// the same musician may play in several orchestras.
// A simple foreign key is not sufficient:
// an intermediate table is required to link
// - an orchestra_id to a
// - user_id
// The tag `many2many:orchestra_members;` in GORM defines
// a many-to-many relationship between `Orchestra` and `User`
// via a join table named `orchestra_members`.
// See docs/backend/database/orchestras.md :

// The join table with a
// - composite primary key (OrchestraID + UserID),
// which prevents the same User from being added twice
// to the same Orchestra
// Keeping the singular form complies with Go/GORM conventions
// Gorm will generate from correctly from OrchestraMember the `orchestra_members` table.

type OrchestraMember struct {
	OrchestraID uint32    `gorm:"primaryKey;not null"`
	UserID      uint32    `gorm:"primaryKey;not null"`
	CreatedAt   time.Time `json:"createdAt"`
}

type Orchestra struct {
	ID       uint32 `gorm:"primaryKey;autoIncrement" json:"id"`
	Name     string `gorm:"size:100;not null" json:"name"`
	SafeName string `gorm:"size:255;uniqueIndex" json:"safe_name"`

	// Foreign key to the user who owns and manages this orchestra.
	ConductorID uint32 `gorm:"not null;index" json:"-"`
	Conductor   User   `gorm:"foreignKey:ConductorID;references:ID;constraint:OnUpdate:CASCADE,OnDelete:RESTRICT;" json:"-"`

	// Syntax Relation : Members []User
	// 	  with : ‘User’ is a table
	// 		and via information: many2many:orchestra_members;
	// States Gorm that "Members" and "User" have a specific
	// relationship, namely a many-to-many relationship via the
	// orchestra_members table;
	// which is defined via the stating in server.go
	//   SetupJoinTable(&models.Orchestra{}, "Members", &models.OrchestraMember{})
	//  --> defined by the structure type OrchestraMember
	// Orchestra --> Gorm will create table orchestras
	// OrchestraMember --> Gorm will create table orchestra_members

	// As the slice is called ‘Members’ and is of type []User,
	// GORM uses *User to manipulate the association
	// (Append, Delete, Replace).
	Members []User `gorm:"many2many:orchestra_members;" json:"-"`

	IsDemo bool `gorm:"default:false" json:"is_demo"`

	CreatedAt time.Time `json:"createdAt"`
	UpdatedAt time.Time `json:"updatedAt"`
}

// Create inserts a new orchestra record into the database.
func (o *Orchestra) Create(db *gorm.DB) error {
	// We record the orchestra without asking GORM to automatically
	// create or edit the associated users : Conductor or Member
	return db.Omit("Conductor", "Members").Create(o).Error
}

// Delete permanently removes the orchestra and its membership records.
func (o *Orchestra) Delete(db *gorm.DB) (int64, error) {
	var rowsAffected int64

	err := db.Transaction(func(tx *gorm.DB) error {
		// Remove all membership records without deleting the users.
		if err := tx.Where("orchestra_id = ?", o.ID).
			Delete(&OrchestraMember{}).Error; err != nil {
			return err
		}

		// Delete the orchestra itself.
		result := tx.Delete(o)
		if result.Error != nil {
			return result.Error
		}

		rowsAffected = result.RowsAffected
		return nil
	})

	return rowsAffected, err
}

// Update modifies an existing orchestra record.
func (o *Orchestra) Update(db *gorm.DB) error {
	return db.Omit("Conductor", "Members").Save(o).Error
}

// FindByIDWithDetails loads an orchestra along with its conductor and members.
func (o *Orchestra) FindByIDWithDetails(db *gorm.DB, id uint32) error {
	return db.
		Preload("Conductor").
		Preload("Members", func(db *gorm.DB) *gorm.DB {
			return db.Order("user_name ASC")
		}).
		First(o, id).Error
}

// FindByID
func (o *Orchestra) FindByID(db *gorm.DB, id uint32, isDemo bool) error {
	// Base query
	query := db.Model(&Orchestra{})

	// If we are in demo mode, we hide the non demo elements
	if isDemo {
		query = query.Where("is_demo = ?", true)
	}

	return query.First(o, id).Error
}

// AddMember adds a user to the orchestra's members via orchestra_members.
func (o *Orchestra) AddMember(db *gorm.DB, member *User) error {
	return db.Model(o).Association("Members").Append(member)
}

// RemoveMember removes a user from the orchestra's members without deleting the user.
func (o *Orchestra) RemoveMember(db *gorm.DB, member *User) error {
	return db.Model(o).Association("Members").Delete(member)
}

// FindMemberByID checks whether a user with memberId is already a member of orchestra o.
// Returns the matching count (0 or 1), nil if found.
func (o *Orchestra) FindMemberByID(db *gorm.DB, memberId uint32) (int64, error) {
	if o == nil || o.ID == 0 || memberId == 0 {
		return 0, gorm.ErrRecordNotFound
	}

	assoc := db.Model(o).Where("users.id = ?", memberId).Association("Members")
	if assoc.Error != nil {
		return 0, assoc.Error
	}

	count := assoc.Count()
	return count, nil
}

// ListMembers loads and returns the members of the orchestra.
func (o *Orchestra) ListMembers(db *gorm.DB) ([]User, error) {
	var members []User
	err := db.Model(o).Association("Members").Find(&members)
	return members, err
}

// CountMembers returns the number of members in the orchestra.
func (o *Orchestra) CountMembers(db *gorm.DB) int64 {
	return db.Model(o).Association("Members").Count()
}

// ListConductedOrchestras returns all orchestras conducted by the user.
func (u *Orchestra) ListConductedOrchestras(db *gorm.DB) ([]Orchestra, error) {
	var orchestras []Orchestra
	err := db.Where("conductor_id = ?", u.ID).Find(&orchestras).Error
	return orchestras, err
}

//	conductor 1 : Symphony Prague - Symphony Budapest
//  Users: 			: 	Flute/Brass 			Piano/Violin/Flute

// ListOrchestras
// Will list the Orchestras only for a conductor
// with pagination and optional filters:
//   - search: matches orchestra name or safe_name of conductor
//   - memberID: matches a member's ID in the users table via orchestra_members
func ListOrchestras(
	db *gorm.DB,
	conductorID *uint32,
	pagination *Pagination,
	search *string,
	memberID *uint32,
	isDemo bool,
) (*Pagination, error) {
	var orchestras []*Orchestra

	query := db.Model(&Orchestra{}).
		Preload("Members").
		Where("orchestras.is_demo = ?", isDemo)

		// Apply the filter only if requested by the service
	if conductorID != nil {
		query = query.Where("orchestras.conductor_id = ?", *conductorID)
	}

	// 1. Filter by orchestra name / safe_name
	if search != nil && *search != "" {
		logger.DB.Debug("search (Orchestra Name): %s SearchMode %s", *search, pagination.SearchMode)
		searchTerm := buildSearchTerm(*search, pagination.SearchMode)
		query = query.Where(
			"(orchestras.name LIKE ? OR orchestras.safe_name LIKE ?)",
			searchTerm,
			searchTerm,
		)
	}

	// 2. Filter by member ID via orchestra_members
	if memberID != nil && *memberID != 0 {
		logger.DB.Info("memberID %d", *memberID)
		query = query.
			Joins("JOIN orchestra_members ON orchestra_members.orchestra_id = orchestras.id").
			Where("orchestra_members.user_id = ?", *memberID).
			Distinct("orchestras.*")
	}

	// 3. Apply pagination scope
	err := query.Scopes(paginate(pagination, query, pagination.Sort, "orchestras")).
		Find(&orchestras).Error
	if err != nil {
		return nil, err
	}

	pagination.Rows = orchestras
	return pagination, nil
}

func buildSearchTerm(value, mode string) string {
	switch mode {
	case "startsWith":
		return value + "%"
	case "exact":
		return value
	case "contains":
		fallthrough
	default:
		return "%" + value + "%"
	}
}

func ListOrchestraMembers(
	db *gorm.DB,
	orchestraID uint32,
	pagination *Pagination,
	memberID *uint32,
	isDemo bool,
) (*Pagination, error) {
	var members []*User

	query := db.Table("users").
		Joins("JOIN orchestra_members ON orchestra_members.user_id = users.id").
		Joins("JOIN orchestras ON orchestras.id = orchestra_members.orchestra_id").
		Where("orchestra_members.orchestra_id = ?", orchestraID).
		Where("orchestras.is_demo = ?", isDemo)

	if memberID != nil && *memberID != 0 {
		logger.DB.Info("memberID (member_id) : %d", *memberID)
		query = query.Where("users.id = ?", *memberID)
	}

	// Computed Sort
	finalSort := getOrchestraMembersSort(pagination.Sort)

	err := query.Scopes(paginate(pagination, query, finalSort, "users")).
		Find(&members).Error
	if err != nil {
		return nil, err
	}

	pagination.Rows = members
	return pagination, nil
}

func getOrchestraMembersSort(sort string) string {
	switch strings.TrimSpace(sort) {
	case "id ASC":
		return "users.id ASC"
	case "id DESC":
		return "users.id DESC"
	case "username ASC":
		return "users.username ASC"
	case "username DESC":
		return "users.username DESC"
	case "created_at ASC":
		return "users.created_at ASC"
	case "created_at DESC":
		return "users.created_at DESC"
	case "updated_at ASC":
		return "users.updated_at ASC"
	case "updated_at DESC":
		return "users.updated_at DESC"
	default:
		return "users.updated_at DESC"
	}
}
