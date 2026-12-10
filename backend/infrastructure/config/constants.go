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
	IDAdmin         uint32 = 1
	IDUserDemo      uint32 = 2
	IDConductorDemo uint32 = 3
)
