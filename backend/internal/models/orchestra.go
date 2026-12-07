package models

import (
	"time"

	"gorm.io/gorm"
)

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

	Members []User `gorm:"many2many:orchestra_members;" json:"-"`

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
func (o *Orchestra) FindByID(db *gorm.DB, id uint32) error {
	return db.First(o, id).Error
}

// AddMember adds a user to the orchestra's members via orchestra_members.
func (o *Orchestra) AddMember(db *gorm.DB, member *User) error {
	return db.Model(o).Association("Members").Append(member)
}

// RemoveMember removes a user from the orchestra's members without deleting the user.
func (o *Orchestra) RemoveMember(db *gorm.DB, member *User) error {
	return db.Model(o).Association("Members").Delete(member)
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
func (u *User) ListConductedOrchestras(db *gorm.DB) ([]Orchestra, error) {
	var orchestras []Orchestra
	err := db.Where("conductor_id = ?", u.ID).Find(&orchestras).Error
	return orchestras, err
}
