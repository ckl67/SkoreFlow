import { useState } from 'react';
import type { OrchestraPublicResponse } from '../../../../shared/types/orchestra';
import OrchestraMembers from './OrchestraMembers';

type Props = {
  orchestra: OrchestraPublicResponse;
  showButtonShowMember?: boolean;
};

export default function OrchestraMemberItem({
  orchestra,
  showButtonShowMember = true,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Orchestra header */}
      <div className="flex items-center justify-between gap-4 px-5 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="truncate font-semibold text-slate-900">
            {orchestra.name}
          </span>
        </div>

        {showButtonShowMember && (
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className={`shrink-0 cursor-pointer rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
              isOpen
                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {isOpen ? 'Hide members' : 'Show members'}
          </button>
        )}
      </div>

      {/* List of members (displayed only if open) */}
      {isOpen && (
        <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4">
          <OrchestraMembers
            page={1}
            orchestra_id={orchestra.id}
            enabled={isOpen}
          />
        </div>
      )}
    </li>
  );
}
