import {
  GetOrchestrasPageRequest,
  GetOrchestrasPageResponse,
  GetOrchestraMembersPageRequest,
} from '../../../../shared/types/orchestra';

import {
  GetUsersPageResponse,
  ProfileUserResponse,
} from '../../../../shared/types/user';

import {
  CreateOrchestraRequest,
  CreateOrchestraResponse,
} from '../../../../shared/types/orchestra';

import { OrchestraPublicResponse } from '../../../../shared/types/orchestra';
import { apiRequest } from '../../api/client';
import { Pagination } from '../../config/pagination';
import { apiBinaryRequest } from '../../api/client';

import { logger } from '../../../logger/logger';

/**
 * getOrchestrasPage
 * @param param0
 * @returns
 */
export function getOrchestrasPage({
  page = 1,
  limit = Pagination.orchestras.defaultLimit,
  sort = 'id asc',
  name,
  member_id,
}: GetOrchestrasPageRequest = {}): Promise<GetOrchestrasPageResponse> {
  // We construct the GET url
  const params = new URLSearchParams();

  params.append('page', String(page));
  params.append('limit', String(limit));
  params.append('sort', sort);

  if (name) {
    params.append('name', name);
  }

  if (member_id) {
    params.append('member_id', String(member_id));
  }

  const token = localStorage.getItem('token');

  // Remark
  // If there is no need to read the content on the spot:
  //    `return apiRequest(...)` is sufficient (the Promise will be awaited by the React component or the final caller).
  //    It is the final caller (useEffect) that will call `await` or
  // If you need to read or manipulate the data immediately:
  //  `await` is essential to convert `Promise<T>` to `T`.
  if (token) {
    return apiRequest<GetOrchestrasPageResponse>(
      'GET',
      `/orchestras?${params.toString()}`
    );
  }

  return apiRequest<GetOrchestrasPageResponse>(
    'GET',
    `/demo/orchestras?${params.toString()}`
  );
}

export function getOrchestra(id: number) {
  const token = localStorage.getItem('token');

  if (token) {
    return apiRequest<OrchestraPublicResponse>('GET', `/orchestras/${id}`);
  }

  return apiRequest<OrchestraPublicResponse>('GET', `/demo/orchestras/${id}`);
}

export function getOrchestraMembersPage({
  page = 1,
  limit = Pagination.orchestras.defaultLimit,
  sort = 'id asc',
  searchMode = 'contains',
  orchestra_id,
  member_id,
}: GetOrchestraMembersPageRequest = {}): Promise<GetUsersPageResponse> {
  const params = new URLSearchParams();

  params.append('page', String(page));
  params.append('limit', String(limit));
  params.append('sort', sort);
  params.append('searchMode', searchMode);

  if (orchestra_id) {
    params.append('orchestra_id', String(orchestra_id));
  }

  if (member_id) {
    params.append('member_id', String(member_id));
  }

  const token = localStorage.getItem('token');

  logger.debug(
    'orchestra',
    `orchestra_id ${orchestra_id} member_id ${member_id}`
  );

  if (token) {
    return apiRequest<GetUsersPageResponse>(
      'GET',
      `/orchestras/members?${params.toString()}`
    );
  }

  return apiRequest<GetUsersPageResponse>(
    'GET',
    `/demo/orchestras/members?${params.toString()}`
  );
}

/**
 * Fetches the conductor of the given orchestra.
 * Uses the authenticated endpoint when a token is present, otherwise falls back to the demo route.
 *
 * @param id - Orchestra identifier.
 */
export function getOrchestraConductor(id: number) {
  const token = localStorage.getItem('token');

  if (token) {
    return apiRequest<ProfileUserResponse>(
      'GET',
      `/orchestras/${id}/conductor`
    );
  }

  return apiRequest<ProfileUserResponse>(
    'GET',
    `/demo/orchestras/${id}/conductor`
  );
}
