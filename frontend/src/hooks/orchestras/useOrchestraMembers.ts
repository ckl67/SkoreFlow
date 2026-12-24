import { useEffect, useState } from 'react';
import { getOrchestraMembersPage } from '../../services/orchestras/orchestrasService';
import { UserPublicResponse } from '../../../../shared/types/user';
import { logger } from '../../../logger/logger';

type UseOrchestraMembersReturn = {
  members: UserPublicResponse[] | undefined;
  totalPages: number;
  loading: boolean;
};

/**
 * Will recover a list of members for a given orchestra
 * @param page : The members located at 'page'
 * @param enabled : Whether the request should be executed
 * @param sort : Sort order
 * @param orchestra_id : The orchestra id
 * @param member_id : Optional member id filter
 * @returns : UseOrchestraMembersReturn
 */
export function useOrchestraMembers(
  page: number = 1,
  enabled: boolean = true,
  sort?: string,
  orchestra_id?: number,
  member_id?: number
): UseOrchestraMembersReturn {
  const [members, setMembers] = useState<UserPublicResponse[] | undefined>(
    undefined
  );
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return;
    }

    async function loadMembers() {
      setLoading(true);
      try {
        logger.debug(
          'orchestra',
          `Loading members for orchestra ${orchestra_id} eventually for member ${member_id} page ${page} `
        );
        const res = await getOrchestraMembersPage({
          page,
          orchestra_id,
          member_id,
        });

        // If total_rows is 0, an empty slice is forced to prevent inconsistencies in the back end
        if (res.total_rows === 0) {
          setMembers([]);
          setTotalPages(0);
        } else {
          setMembers(res.users ?? []);
          setTotalPages(res.total_pages);
        }

        logger.debug(
          'orchestra',
          'Total Pages rows',
          res.total_pages,
          res.total_rows
        );
      } catch (error) {
        logger.error('orchestra', 'Failed loading orchestra members', error);
      } finally {
        setLoading(false);
      }
    }

    loadMembers();
  }, [enabled, orchestra_id, member_id, page]);

  return {
    members,
    totalPages,
    loading,
  };
}
