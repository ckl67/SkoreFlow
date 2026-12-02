// cspell:words CNIL ovhcloud
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicyPage() {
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
          SkoreFlow &mdash; Privacy Policy
        </h1>
        <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-500">
          Last updated: November 30, 2026
        </p>
      </header>

      {/* Body */}
      <div className="mt-8 space-y-8 text-sm leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            1. Introduction
          </h2>
          <p>
            This Privacy Policy explains how personal data is processed when
            users access and use SkoreFlow Cloud.
          </p>
          <p>SkoreFlow is operated by an individual established in France.</p>
          <div className="rounded-lg border border-gray-200 bg-gray-50/70 p-4 text-xs text-gray-700 space-y-1">
            <p>
              <strong className="font-semibold text-gray-900">
                Data Controller: Christian Klugesherz
              </strong>
            </p>
            <p>
              <strong className="font-semibold text-gray-900">
                {'Contact: '}
              </strong>
              <a
                href="https://www.ovhcloud.com/fr/contact/"
                className="font-medium text-indigo-600 hover:underline"
              >
                contact@skoreflow.fr
              </a>
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            2. Personal Data We Process
          </h2>
          <p>
            Depending on how users interact with SkoreFlow, the following
            categories of data may be processed:
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>
              Account information, including email address and user identifier.
            </li>
            <li>Authentication and security information.</li>
            <li>User profile information.</li>
            <li>Musical score files uploaded by users.</li>
            <li>Personal annotations and associated metadata.</li>
            <li>Technical logs and diagnostic information.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            3. Purposes of Processing
          </h2>
          <p>Personal data may be processed for the following purposes:</p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>Creating and managing user accounts.</li>
            <li>Providing access to SkoreFlow Cloud.</li>
            <li>Storing and retrieving user-uploaded files.</li>
            <li>Managing personal score libraries and annotations.</li>
            <li>Maintaining application security.</li>
            <li>Diagnosing technical problems.</li>
            <li>Responding to support and legal requests.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            4. Legal Bases
          </h2>
          <p>
            Depending on the processing activity, personal data may be processed
            on the basis of:
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>
              Performance of a contract or steps taken at the user&apos;s
              request.
            </li>
            <li>Compliance with legal obligations.</li>
            <li>
              Legitimate interests, including service security and abuse
              prevention.
            </li>
            <li>Consent, where legally required.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            5. Data Hosting and Service Providers
          </h2>
          <p>
            SkoreFlow Cloud is hosted on infrastructure provided by OVHcloud.
          </p>
          <p>
            OVHcloud may process personal data on behalf of the service operator
            as part of its hosting services.
          </p>
          <p>
            Other service providers may be involved in operating the
            application, such as email delivery providers.
          </p>
          <p>
            Relevant service providers and their processing arrangements will be
            documented as the service evolves.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            6. Data Retention
          </h2>
          <p>
            Personal data is retained only for as long as necessary for the
            purposes for which it was collected, subject to applicable legal
            retention requirements.
          </p>
          <p>
            Specific retention periods will be determined according to the type
            of data and its purpose.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            7. Data Security
          </h2>
          <p>
            SkoreFlow implements appropriate technical and organizational
            measures designed to protect personal data against unauthorized
            access, alteration, disclosure or destruction.
          </p>
          <p>No internet-based service can guarantee absolute security.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            8. User Rights
          </h2>
          <p>
            Subject to applicable legal conditions, users may exercise their
            rights to:
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>Access their personal data.</li>
            <li>Request correction of inaccurate data.</li>
            <li>Request deletion of personal data.</li>
            <li>Request restriction of processing.</li>
            <li>Object to certain processing activities.</li>
            <li>Request data portability where applicable.</li>
            <li>Withdraw consent where processing is based on consent.</li>
          </ul>
          <p>Requests may be submitted to:</p>

          <p>
            Users may also lodge a complaint with the French Data Protection
            Authority (CNIL).
          </p>
          <p>
            Website:{' '}
            <a
              href="https://www.cnil.fr/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-indigo-600 hover:underline"
            >
              https://www.cnil.fr/
            </a>
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            9. Cookies and Similar Technologies
          </h2>
          <p>
            SkoreFlow may use technologies necessary for authentication,
            security and application functionality.
          </p>
          <p>
            Any additional analytics or advertising technologies will be
            documented separately and implemented in accordance with applicable
            consent requirements.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            10. Changes to This Policy
          </h2>
          <p>
            This Privacy Policy may be updated to reflect changes in the
            application, its infrastructure or applicable legislation.
          </p>
          <p>Significant changes will be communicated where required by law.</p>
        </section>

        <section className="space-y-2 border-t border-gray-100 pt-6">
          <h2 className="text-lg font-semibold text-gray-900">11. Contact</h2>
          <p>For privacy-related questions:</p>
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
