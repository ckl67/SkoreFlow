//go:build dev

// Due to instance : go:build dev
// config/constants_dev.go file will only be consider thanks to -tags dev
// See
// - backend Makefile
// - air.toml / $BUILD_TAGS
// - vsc settings.json

package config

// Linked to the order creation of the users in bootstrap.go
const (
	//	IDAdmin         uint32 = 1
	//	IDUserDemo      uint32 = 2
	//	IDConductorDemo uint32 = 3
	IDUser1      uint32 = 4
	IDUser2      uint32 = 5
	IDUser3      uint32 = 6
	IDUser4      uint32 = 7
	IDUser5      uint32 = 8
	IDUser6      uint32 = 9
	IDModerator1 uint32 = 10
	IDModerator2 uint32 = 11
	IDConductor1 uint32 = 12
	IDConductor2 uint32 = 13
	IDFlute      uint32 = 14
	IDViolin     uint32 = 15
	IDPiano      uint32 = 16
	IDGuitar     uint32 = 17
	IDBass       uint32 = 18
	IDDrum       uint32 = 19
	IDVoice      uint32 = 20
)
