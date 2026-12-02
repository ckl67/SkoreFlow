import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function LegalNoticePage() {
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
          SkoreFlow &mdash; Legal Notice
        </h1>
        <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-500">
          Last updated: November 30, 2026
        </p>
      </header>

      {/* Body */}
      <div className="mt-8 space-y-8 text-sm leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Website Publisher
          </h2>
          <p>SkoreFlow is operated by:</p>
          <dl className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-x-4 gap-y-2 rounded-lg border border-gray-200 bg-gray-50/70 p-4 text-xs sm:text-sm">
            <dt className="font-semibold text-gray-900">
              Christian Klugesherz:
            </dt>
            <dd>
              <a
                href="mailto:contact@skoreflow.fr"
                className="font-medium text-indigo-600 hover:underline"
              >
                contact@skoreflow.fr
              </a>
            </dd>
          </dl>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Hosting Provider
          </h2>
          <p>The SkoreFlow Cloud service is hosted by:</p>
          <div className="rounded-lg border border-gray-200 bg-gray-50/70 p-4 text-xs sm:text-sm space-y-1">
            <p className="font-semibold text-gray-900">OVH SAS</p>
            <p className="text-gray-700">2 rue Kellermann</p>
            <p className="text-gray-700">59100 Roubaix</p>
            <p className="text-gray-700">France</p>
            <p className="pt-1">
              Website:{' '}
              <a
                href="https://www.ovhcloud.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-indigo-600 hover:underline"
              >
                https://www.ovhcloud.com/
              </a>
            </p>
          </div>
          <p>
            The actual hosting infrastructure and data location depend on the
            selected OVHcloud service and data centre.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Service Description
          </h2>
          <p>
            SkoreFlow is a software application designed for the private
            management, organization and annotation of personal musical score
            collections.
          </p>
          <p>
            The service is available as a hosted application and may also be
            distributed as independently installed software, subject to a
            separate software license.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Intellectual Property
          </h2>
          <p>
            Unless otherwise stated, SkoreFlow software, its design, branding
            and original materials are protected by applicable intellectual
            property laws.
          </p>
        </section>

        <section className="space-y-2 border-t border-gray-100 pt-6">
          <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
          <p>For legal or general enquiries:</p>
          <p>
            <a
              href="mailto:contact@skoreflow.fr"
              className="font-medium text-indigo-600 hover:underline"
            >
              contact@skoreflow.fr
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}
