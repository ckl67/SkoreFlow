import { useEffect, useState } from 'react';
import { getOrchestraConductor } from '../../services/orchestras/orchestrasService';
import { logger } from '../../../logger/logger';
import type { UserPublicResponse } from '../../../../shared/types/user';

type UseOrchestraConductorReturn = {
  conductor: UserPublicResponse | undefined;
  isLoading: boolean;
};

export function useOrchestraConductor(
  enabled: boolean = true,
  id: number
): UseOrchestraConductorReturn {
  const [conductor, setConductor] = useState<UserPublicResponse>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }
    let cancelled = false;

    async function loadConductor() {
      setIsLoading(true);
      try {
        const res = await getOrchestraConductor(id);
        logger.debug('orchestra', 'res raw:', res);

        if (!cancelled) {
          setConductor(res.user);
        }
      } catch (error) {
        if (!cancelled) {
          logger.error('Orchestra', 'Failed loading conductor', error);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadConductor();

    return () => {
      cancelled = true;
    };
  }, [enabled, id]);

  return { conductor, isLoading };
}
