## Route : /orchestras

GetOrchestrasPage
Login : Conductor
Returns the orchestras for the logged conductor (=user)
with optional pagination and "orchestra name" (name)
and "member_id" filtering.

A conductor can be of charge of several orchestras

- name : allows to filter on an orchestra name
- member_id : allows to know if member_id belong to one of its orchestra

For example will return that member_id=14 belong to conductor orchestra :

- Hard Rock Band The ThunderSplash
- Jazz Band Budapest

## Route : /orchestras/:id

GetOrchestra
Login : Conductor
Returns for conductor only one orchestra based on the orchestra's id (/:id)
For example : for the logged conductor, will return orchestra :

- Jazz Band Budapest

## Route : /orchestras/members

GetOrchestraMembersPage
Login : Conductor
Fetches a paginated list of Members for an orchestras with optional search filters
Example : for logged conductor1, will fetches
List of members for Conductor1
orchestra_id, member_id

## Route : /me/orchestras

GetUserOrchestrasPage
Login : User
Fetches a paginated list of orchestras in which the authenticated user
participates, with optional pagination and name (orchastra name) filtering.
Example : for user this can return - Phylarmony of Budapest - Jazz of Strasbourg

## Route : /orchestras/:id/conductor

GetOrchestraConductor
Login : User
Returns for any user (logged) belonging to orchestra's id (/:id)
the conductor profile information

## Route : /orchestras/:id/members/:member_id/avatar

GetOrchestraMembersAvatar :
Login : Conductor
Fetches for the logged conductor, the Avatar's (blob) file
of one of its member : referencing by member_id
member_id must belong to the orchestra of the conductor

## Route : /orchestras/:id/conductor/avatar

GetOrchestraConductorsAvatar :
Login : User
GetOrchestraConductorsAvatar
Fetches for the logged user, the conductor avatar (blob) file
referenced by the id = orchestra id

```mermaid

stateDiagram


orchestrasPage --> OrchestraMemberItem
orchestrasPage --> OrchestraConductorItem

OrchestraMemberItem --> OrchestraMembers
OrchestraConductorItem --> OrchestraConductors

OrchestraConductors --> OrchestraConductorAvatar
OrchestraMembers --> OrchestraMemberAvatar
```
