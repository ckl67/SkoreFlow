import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function TermsOfUsePage() {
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
          SkoreFlow &mdash; Terms of Use
        </h1>
        <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-500">
          Effective date: December 2026
        </p>
      </header>

      {/* Body */}
      <div className="mt-8 space-y-8 text-sm leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            1. About SkoreFlow
          </h2>
          <p>
            SkoreFlow is a software application designed to help musicians
            manage, organize, store and annotate their personal musical score
            collections.
          </p>
          <p>
            The application is available through two distinct distribution
            models:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-gray-600">
            <li>
              <strong className="font-semibold text-gray-800">
                SkoreFlow Cloud:
              </strong>{' '}
              a hosted service operated by the publisher.
            </li>
            <li>
              <strong className="font-semibold text-gray-800">
                SkoreFlow Self-hosted:
              </strong>{' '}
              an independently installed version, subject to a separate software
              license.
            </li>
          </ul>
          <p>
            SkoreFlow does not operate a public catalogue of musical scores and
            does not sell or provide musical works.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            2. Acceptance of These Terms
          </h2>
          <p>
            By creating an account or using SkoreFlow Cloud, users agree to
            these Terms of Use.
          </p>
          <p>
            Users who do not agree with these Terms must not use the service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            3. User Accounts
          </h2>
          <p>Users are responsible for:</p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>Providing accurate registration information.</li>
            <li>Maintaining the confidentiality of their credentials.</li>
            <li>Protecting access to their accounts.</li>
            <li>Reporting any suspected unauthorized access.</li>
          </ul>
          <p>
            Users must not access another user&apos;s account or personal
            library without authorization.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            4. User Content and Copyright
          </h2>
          <p>
            Users retain responsibility for the content they upload, store or
            manage through SkoreFlow.
          </p>
          <p>
            Users must ensure that they have the necessary rights, licenses or
            legal permissions to reproduce and store their uploaded files.
          </p>
          <p>
            SkoreFlow does not grant any copyright, reproduction or distribution
            rights over musical works or documents.
          </p>
          <p>
            Users must comply with applicable copyright and intellectual
            property laws.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            5. Private Storage
          </h2>
          <p>
            SkoreFlow Cloud is designed for individual and private management of
            musical scores.
          </p>
          <p>
            User-uploaded files are not intended to be published in a public
            catalogue or made available to other users.
          </p>
          <p>
            Each user is responsible for respecting the access restrictions
            associated with their account.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            6. Prohibited Activities
          </h2>
          <p>Users must not:</p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>Upload or store unlawful content.</li>
            <li>Infringe third-party intellectual property rights.</li>
            <li>Attempt to access another user&apos;s files or account.</li>
            <li>Circumvent technical security or storage restrictions.</li>
            <li>
              Interfere with the security, integrity or availability of the
              service.
            </li>
            <li>Use SkoreFlow for unlawful purposes.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            7. Storage and Usage Limits
          </h2>
          <p>SkoreFlow may impose storage quotas and technical usage limits.</p>
          <p>The applicable limits will be displayed within the service.</p>
          <p>
            SkoreFlow may introduce additional subscription plans or paid
            features in the future.
          </p>
          <p>
            Any future paid service will be subject to clearly disclosed pricing
            and applicable contractual conditions before purchase.
          </p>
          <p>
            No payment is required under the free version currently offered.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            8. Service Availability and Data Protection
          </h2>
          <p>
            SkoreFlow will make reasonable efforts to maintain the availability
            and security of its hosted service.
          </p>
          <p>
            However, continuous availability and absolute data preservation
            cannot be guaranteed.
          </p>
          <p>
            Users are encouraged to maintain independent backups of important
            files.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            9. Content Reports and Copyright Complaints
          </h2>
          <p>
            Users and third parties may report content suspected of being
            unlawful or infringing intellectual property rights.
          </p>
          <p>
            Reports will be reviewed in accordance with applicable law and the
            SkoreFlow Copyright Policy.
          </p>
          <p>
            Where appropriate, access to the relevant content may be restricted
            or removed.
          </p>
          <p>
            Users affected by such decisions will be informed of the reasons and
            available means of contesting the decision, where required by law.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            10. Suspension and Termination
          </h2>
          <p>SkoreFlow may restrict or suspend an account in the event of:</p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>Serious or repeated violations of these Terms.</li>
            <li>Unauthorized access attempts.</li>
            <li>Security threats.</li>
            <li>
              Legal requirements or valid orders from competent authorities.
            </li>
          </ul>
          <p>
            Where reasonably possible and legally permitted, the user will be
            informed of the reasons.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            11. Account Closure and Data Deletion
          </h2>
          <p>
            Users may request account closure and deletion of their associated
            personal data.
          </p>
          <p>
            Deletion will be carried out in accordance with applicable legal
            obligations and the SkoreFlow Privacy Policy.
          </p>
          <p>
            Certain information may be retained where legally required or
            necessary for the establishment, exercise or defense of legal
            claims.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            12. Changes to the Service and These Terms
          </h2>
          <p>SkoreFlow may evolve over time.</p>
          <p>
            Significant changes to these Terms will be communicated to users
            where required by law.
          </p>
          <p>
            The updated version and its effective date will be published on the
            website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            13. Applicable Law
          </h2>
          <p>
            These Terms are governed by French law, subject to mandatory
            provisions of applicable consumer protection legislation.
          </p>
          <p>
            Where a user qualifies as a consumer, mandatory rights and
            protections under applicable law remain unaffected.
          </p>
        </section>

        <section className="space-y-2 border-t border-gray-100 pt-6">
          <h2 className="text-lg font-semibold text-gray-900">14. Contact</h2>
          <p>For questions concerning these Terms:</p>
          <p>
            {'You can send an email to : '}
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
