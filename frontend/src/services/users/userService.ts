import { apiRequest } from '../../api/client';
import type { ProfileUserResponse } from '../../../../shared/types/user';
import {
  GetUserOrchestrasPageRequest,
  GetUserOrchestrasPageResponse,
} from '../../../../shared/types/user';
import { Pagination } from '../../config/pagination';

import { logger } from '../../../logger/logger';

export async function getProfile() {
  return apiRequest<ProfileUserResponse>('GET', '/me');
}

/**
 * getUserOrchestrasPage
 * @param param0
 * @returns
 */
export function getUserOrchestrasPage({
  page = 1,
  limit = Pagination.orchestras.defaultLimit,
  sort = 'id asc',
  name,
}: GetUserOrchestrasPageRequest = {}): Promise<GetUserOrchestrasPageResponse> {
  // We construct the GET url
  const params = new URLSearchParams();

  params.append('page', String(page));
  params.append('limit', String(limit));
  params.append('sort', sort);

  if (name) {
    params.append('name', name);
  }
  const token = localStorage.getItem('token');

  if (token) {
    return apiRequest<GetUserOrchestrasPageResponse>(
      'GET',
      `/me/orchestras?${params.toString()}`
    );
  }
  return apiRequest<GetUserOrchestrasPageResponse>(
    'GET',
    `/demo/me/orchestras?${params.toString()}`
  );
}
