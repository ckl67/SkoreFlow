import { useEffect, useState } from 'react';
import { getUserOrchestrasPage } from '../../services/users/userService';
import { logger } from '../../../logger/logger';
import { OrchestraPublicResponse } from '../../../../shared/types/orchestra';

// The business type (OrchestraPublicResponse) describes a valid orchestra
// and does not depend on React's lifecycle.
//
// The hook return contract reflects the asynchronous state of the data:
// `undefined` means the orchestra has not been loaded yet.
// This is a React state concern, not a business model requirement.
// In fact on the first render, we haven’t yet received the backend orchestra.
// Your return type must therefore account for this possibility:
//
// `await` cannot be used directly within a React component
// A React component is not asynchronous --> We must use `useEffect()`.

type UseUserOrchestrasReturn = {
  orchestras: OrchestraPublicResponse[] | undefined;
  totalPages: number;
  isLoading: boolean;
};

/**
 * Will recover a list of orchestras depending on some filter
 * @param page : The orchestras located at 'page'
 * @param sort : "orchestra asc", "orchestra desc",..
 * @returns : UseUserOrchestrasReturn
 */
export function useUserOrchestras(
  page: number = 1,
  sort?: string,
  name?: string
): UseUserOrchestrasReturn {
  const [orchestras, setOrchestras] = useState<
    OrchestraPublicResponse[] | undefined
  >(undefined);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let cancelled = false;

    async function loadUserOrchestras() {
      setIsLoading(true);
      try {
        logger.debug('user', `Loading orchestras ${page} with name ${name}`);
        const res = await getUserOrchestrasPage({ page, name, sort });

        if (cancelled) return;

        if (res.total_rows === 0) {
          setOrchestras([]);
          setTotalPages(0);
        } else {
          setOrchestras(res.orchestras ?? []);
          setTotalPages(res.total_pages);
        }

        logger.debug(
          'user',
          'Total Pages rows',
          res.total_pages,
          res.total_rows
        );
      } catch (error) {
        if (cancelled) return;
        logger.error('user', 'Failed loading orchestras', error);
        setOrchestras([]);
        setTotalPages(0);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadUserOrchestras();

    return () => {
      cancelled = true;
    };
  }, [page, sort, name]);

  return {
    orchestras,
    totalPages,
    isLoading,
  };
}
