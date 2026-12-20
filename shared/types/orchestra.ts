export type CreateOrchestraRequest = {
  name: string; // Name of the Orchestra
};

export type CreateOrchestraResponse = {
  message: string;
  id: number; // Id of the Orchestra created
};

export type AddOrchestraMemberRequest = {
  memberId: number; // user Id to add to the Orchestra
};

export type AddOrchestraMemberResponse = {
  message: string;
  id: number; // Id of the Orchestra created
};

export type GetOrchestrasPageRequest = {
  page?: number;
  limit?: number;
  sort?: string;
  searchMode?: string;
  name?: string;
  member_id?: number;
};

export type OrchestraPublicResponse = {
  id: number;
  name: string;
  conductor_id: number;
  is_demo: boolean;
};

export type GetOrchestrasPageResponse = {
  message: string;
  page: number;
  limit: number;
  total_rows: number;
  total_pages: number;
  orchestras: OrchestraPublicResponse[];
};

export type GetOrchestraMembersPageRequest = {
  page?: number;
  limit?: number;
  sort?: string;
  searchMode?: string;
  orchestra_id?: number;
  member_id?: number;
};
