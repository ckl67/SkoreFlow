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
