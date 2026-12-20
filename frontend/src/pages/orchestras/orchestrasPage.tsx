import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/auth/useAuth';
import { UserRole } from '../../../../shared/frontend/enums/userRoles';
import { useOrchestras } from '../../hooks/orchestras/useOrchestras';
import OrchestraItem from '../../components/orchestras/OrchestraItem';

export default function OrchestrasPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const page = 1;

  const { orchestras, totalPages } = useOrchestras(page, 'id asc');

  if (!orchestras) {
    return <div>Loading orchestras...</div>;
  }
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      {/* Orchestras Grid */}
      <div className="mb-6 flex items-baseline justify-between border-b border-slate-200 pb-3">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          All Orchestras
        </h1>
        {orchestras.length > 0 && (
          <span className="text-sm font-medium text-slate-500">
            {orchestras.length}{' '}
            {orchestras.length > 1 ? 'orchestras' : 'orchestra'}
          </span>
        )}
      </div>

      {orchestras.length > 0 ? (
        <ul className="space-y-3">
          {orchestras.map((orchestra) => (
            <OrchestraItem
              key={orchestra.id}
              orchestra={orchestra}
            />
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center text-sm text-slate-500">
          Wait Orchestras
        </div>
      )}
    </div>
  );
}
