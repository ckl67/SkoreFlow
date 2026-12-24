import { OrchestraPublicResponse } from './orchestra';
export type UserPublicResponse = {
  id: number;
  username: string;
  email: string;
  avatar: string;
  role: number;
  isVerified: boolean;
  canBeConductor: boolean;
  preferences: string;
};

// -------------------

export type UpdateProfilerRequest = {
  username: string;
};

// -------------------

export type ProfileUserResponse = {
  message: string;
  user: UserPublicResponse;
};

// -------------------

export type UpdateMailRequest = {
  email: string;
};

export type UpdateMailResponse = {
  message: string;
  email: string;
  pending_email: string;
  token_email: string;
};

// -------------------

export type UploadAvatarResponse = {
  message: string;
  user: UserPublicResponse;
};

// -------------------

export type DeleteAvatarResponse = {
  message: string;
};

// -------------------

export type GetUsersPageResponse = {
  message: string;
  page: number;
  limit: number;
  total_rows: number;
  total_pages: number;
  users: UserPublicResponse[];
};

export type GetUserOrchestrasPageRequest = {
  page?: number;
  limit?: number;
  sort?: string;
  searchMode?: string;
  name?: string;
};

export type GetUserOrchestrasPageResponse = {
  message: string;
  page: number;
  limit: number;
  total_rows: number;
  total_pages: number;
  orchestras: OrchestraPublicResponse[];
};
