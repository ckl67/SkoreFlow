import { useAuth } from '../../hooks/auth/useAuth';
import { useOrchestras } from '../../hooks/orchestras/useOrchestras';
import { useUserOrchestras } from '../../hooks/users/useUserOrchestras';

import OrchestraItem from '../../components/orchestras/OrchestraItem';

export default function OrchestrasPage() {
  const { user } = useAuth();
  const page = 1;

  const { orchestras: conductorOrchestras } = useOrchestras(page, 'id asc');
  const { orchestras: userOrchestras } = useUserOrchestras(page, 'id asc');

  const displayName = user?.username || 'Demo User';

  if (!conductorOrchestras || !userOrchestras) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center text-sm text-slate-500">
        Loading orchestras...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-12 px-4 py-8">
      {/* Section 1: Orchestras conducted by the user */}
      <section>
        <div className="mb-5 flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Conductor Dashboard
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Orchestras led by{' '}
              <span className="text-indigo-600">{displayName}</span>
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Manage and view all orchestras where you are assigned as
              conductor.
            </p>
          </div>

          {conductorOrchestras.length > 0 && (
            <span className="inline-flex w-fit items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
              {conductorOrchestras.length}{' '}
              {conductorOrchestras.length > 1 ? 'orchestras' : 'orchestra'}
            </span>
          )}
        </div>

        {conductorOrchestras.length > 0 ? (
          <ul className="space-y-3">
            {conductorOrchestras.map((orchestra) => (
              <OrchestraItem
                key={orchestra.id}
                orchestra={orchestra}
              />
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center text-sm text-slate-500">
            You are not leading any orchestras yet.
          </div>
        )}
      </section>

      {/* Section 2: Orchestras in which the user participates */}
      <section>
        <div className="mb-5 flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-emerald-600">
              Member
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Orchestras <span className="text-emerald-600">{displayName}</span>{' '}
              belongs to
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              View <b>{userOrchestras.length} </b>
              {userOrchestras.length > 1 ? 'orchestras' : 'orchestra'} in which
              you participate as a member.
            </p>
          </div>
        </div>

        {userOrchestras.length > 0 ? (
          <ul className="space-y-3">
            {userOrchestras.map((userOrchestra) => (
              <OrchestraItem
                key={userOrchestra.id}
                orchestra={userOrchestra}
                showButtonShowMember={false}
              />
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center text-sm text-slate-500">
            You do not belong to any orchestras yet.
          </div>
        )}
      </section>
    </div>
  );
}
