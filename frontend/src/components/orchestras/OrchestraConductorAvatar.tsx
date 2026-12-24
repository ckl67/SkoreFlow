import type { UserPublicResponse } from '../../../../shared/types/user';
import { OrchestraPublicResponse } from '../../../../shared/types/orchestra';
import { useOrchestraConductorAvatar } from '../../hooks/orchestras/useOrchestraConductorsAvatar';

type ConductorAvatarProps = {
  orchestra_id: number;
  user: UserPublicResponse;
};

export function OrchestraConductorAvatar({
  orchestra_id,
  user,
}: ConductorAvatarProps) {
  const avatarURL = useOrchestraConductorAvatar(orchestra_id, user.id);

  if (avatarURL) {
    return (
      <img
        src={avatarURL}
        alt={user.username ? `Avatar of ${user.username}` : 'Avatar'}
        className="h-10 w-10 shrink-0 rounded-full object-cover"
      />
    );
  }

  const initial = user.username?.trim().charAt(0).toUpperCase() || '?';

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700">
      {initial}
    </div>
  );
}
