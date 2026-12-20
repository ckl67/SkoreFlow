import { useOrchestraMembers } from '../../hooks/orchestras/useOrchestraMembers';
import { OrchestraMemberAvatar } from './OrchestraMemberAvatar';

type Props = {
  page?: number;
  enabled: boolean;
  sort?: string;
  orchestra_id?: number;
  member_id?: number;
};

export default function OrchestraMembers({
  page = 1,
  enabled,
  sort,
  orchestra_id,
  member_id,
}: Props) {
  const { members, loading } = useOrchestraMembers(
    page,
    enabled,
    sort,
    orchestra_id,
    member_id
  );

  if (!enabled) return null;
  if (!orchestra_id) return null;
  if (loading || !members) {
    return <p className="text-sm text-slate-500">Loading members...</p>;
  }
  if (members.length === 0) {
    return <p className="text-sm text-slate-500">No members</p>;
  }

  return (
    <ul className="divide-y divide-slate-200/80">
      {members.map((member) => (
        <li
          key={member.id}
          className="flex items-center gap-3 py-2.5"
        >
          <OrchestraMemberAvatar
            orchestra_id={orchestra_id}
            user={member}
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-900">
              {member.username}
            </p>
            <p className="truncate text-xs text-slate-500">{member.email}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
