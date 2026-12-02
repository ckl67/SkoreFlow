import { Link } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';

export default function SoftwareLicensingPage() {
  return (
    <article className="mx-auto w-full max-w-3xl rounded-2xl border border-gray-200 bg-white p-6 sm:p-10 text-gray-700 shadow-sm">
      {/* Back link */}
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-800 hover:underline underline-offset-4"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to home
        </Link>
      </div>

      {/* Document Header */}
      <header className="border-b border-gray-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
          SkoreFlow &mdash; Software Licensing
        </h1>
        <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-500">
          Self-Hosted Edition Status
        </p>
      </header>

      {/* Body */}
      <div className="mt-8 space-y-6 text-sm leading-relaxed">
        {/* Status Banner */}
        <div className="flex items-start gap-3 rounded-lg border border-amber-200  p-4 text-amber-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p className="font-medium">
            The SkoreFlow Self-hosted edition is currently under development.
          </p>
        </div>

        <section className="space-y-4">
          <p>
            <b>
              {' '}
              Distribution of the Self-Hosted edition is intended to be free of
              charge.
            </b>
          </p>
          <p>
            The software will be made available under a separate license
            defining the conditions of use, installation, copying, modification
            and redistribution.
          </p>
          <p>
            Unless expressly authorized by that license, no rights to modify,
            redistribute, sublicense or commercially exploit the software are
            granted.
          </p>
          <p>
            Copyright and other intellectual property rights remain with their
            respective owners, subject to any third-party licenses governing
            incorporated components.
          </p>
          <p>
            A complete software license will be published before the Self-Hosted
            edition is made available for distribution.
          </p>
        </section>
      </div>
    </article>
  );
}
