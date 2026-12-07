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
