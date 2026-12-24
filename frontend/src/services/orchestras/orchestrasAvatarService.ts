import { apiBinaryRequest } from '../../api/client';
import { logger } from '../../../logger/logger';

export async function getOrchestrasMembersAvatar(
  orchestra_id: number,
  member_id: number
) {
  const blob = await apiBinaryRequest(
    'GET',
    `/orchestras/${orchestra_id}/members/${member_id}/avatar`
  );

  return blob;
}

export async function getOrchestrasConductorsAvatar(
  orchestra_id: number,
  member_id: number
) {
  const token = localStorage.getItem('token');

  if (token) {
    const blob = await apiBinaryRequest(
      'GET',
      `/orchestras/${orchestra_id}/members/${member_id}/avatar`
    );
  }

  const blob = await apiBinaryRequest(
    'GET',
    `demo/orchestras/${orchestra_id}/members/${member_id}/avatar`
  );

  return blob;
}
