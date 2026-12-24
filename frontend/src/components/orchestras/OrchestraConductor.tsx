import { useOrchestraConductor } from '../../hooks/orchestras/useOrchestraConductor';
import { OrchestraConductorAvatar } from './OrchestraConductorAvatar';

type Props = {
  enabled: boolean;
  orchestra_id?: number;
};

export default function OrchestraConductor({ enabled, orchestra_id }: Props) {
  if (!enabled || !orchestra_id) return null;

  const { conductor, isLoading } = useOrchestraConductor(enabled, orchestra_id);

  if (isLoading) {
    return <p className="text-sm text-slate-500">Loading conductor...</p>;
  }

  if (!conductor) {
    return <p className="text-sm text-slate-500">No conductor found</p>;
  }

  return (
    <ul className="divide-y divide-slate-200/80">
      <li className="flex items-center gap-3 py-2.5">
        <OrchestraConductorAvatar
          orchestra_id={orchestra_id}
          user={conductor}
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-slate-900">
            {conductor.username}
          </p>
          <p className="truncate text-xs text-slate-500">{conductor.email}</p>
        </div>
      </li>
    </ul>
  );
}
