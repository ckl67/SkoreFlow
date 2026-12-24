import { useEffect, useState } from 'react';
import { getOrchestrasPage } from '../../services/orchestras/orchestrasService';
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

type UseOrchestrasReturn = {
  orchestras: OrchestraPublicResponse[] | undefined;
  isLoading: boolean;
  totalPages: number;
};

/**
 * Will recover a list of orchestras depending on some filter
 * @param page : The orchestras located at 'page'
 * @param sort : "orchestra asc", "orchestra desc",..
 * @returns : UseOrchestrasReturn
 */
export function useOrchestras(
  enabled: boolean = true,
  page: number = 1,
  sort?: string,
  name?: string,
  member_id?: number
): UseOrchestrasReturn {
  const [orchestras, setOrchestras] = useState<OrchestraPublicResponse[]>([]);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }

    let cancelled = false;

    async function loadOrchestras() {
      setIsLoading(true);
      try {
        logger.debug(
          'orchestra',
          `Loading orchestras ${page} with name ${name} with member_id ${member_id} `
        );
        const res = await getOrchestrasPage({ page, name, member_id, sort });

        if (!cancelled) {
          // If total_rows is 0, an empty slice is forced to prevent inconsistencies in the back end
          if (res.total_rows === 0) {
            setOrchestras([]);
            setTotalPages(0);
          } else {
            setOrchestras(res.orchestras ?? []);
            setTotalPages(res.total_pages);
          }
        }

        logger.debug(
          'orchestra',
          'Total Pages rows',
          res.total_pages,
          res.total_rows
        );
      } catch (error) {
        logger.error('orchestra', 'Failed loading orchestras', error);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadOrchestras();

    return () => {
      cancelled = true;
    };
  }, [enabled, page, sort, name, member_id]);

  return {
    orchestras,
    isLoading,
    totalPages,
  };
}
