import { useEffect, useState } from 'react';
import { logger } from '../../../logger/logger';
import { getOrchestrasMembersAvatar } from '../../services/orchestras/orchestrasAvatarService';

// Remember
// Always pairing:
// URL.createObjectURL(...)
// with:
// URL.revokeObjectURL(...)
export function useOrchestraMemberAvatar(
  orchestraId: number,
  memberId: number,
  enabled = true
) {
  const [url, setURL] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      setURL(null);
      return;
    }

    let cancelled = false;
    let objectURL: string | null = null;

    (async () => {
      try {
        const blob = await getOrchestrasMembersAvatar(orchestraId, memberId);
        logger.debug(
          'orchestra',
          `(useOrchestraMemberAvatar) getOrchestrasMembersAvatar( ${orchestraId}, ${memberId}) `
        );
        if (cancelled) return;
        objectURL = URL.createObjectURL(blob);
        setURL(objectURL);
      } catch (err) {
        if (!cancelled) {
          logger.debug('orchestra', 'Failed loading member avatar', err);
          setURL(null);
        }
      }
    })();

    return () => {
      cancelled = true;
      if (objectURL) URL.revokeObjectURL(objectURL);
    };
  }, [orchestraId, memberId, enabled]);

  return url;
}
