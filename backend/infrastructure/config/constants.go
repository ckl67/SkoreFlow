package config

// -------------------------------------------------------------------------
//
//		                  		USERS
//		                  		  │
//		        ┌───────────────┴─────────┐
//		        │               			    │
//		      admin             			   demo
//		        │               			    │
//		   data normal          			 data demo
//		        │                 			  │
//		        ▼                 			  ▼
//		     /scores            		/demo/scores
//		   uid connected   			 no authentication needed
//	  admin = user id : 1 			demo = user id : 2
//
// -------------------------------------------------------------------------
const (
	// Seed user IDs used in demo mode.
	// Must match the creation order in bootstrap.go.
	IDAdmin         uint32 = 1
	IDUserDemo      uint32 = 2
	IDConductorDemo uint32 = 3

	// Seed user IDs used strictly in development mode.
	// Must match the creation order in bootstrap.go.
	// Intentionally kept outside build tags to avoid compilation issues;
	// runtime execution is gated by APP_ENV and SEED_DATA.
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
