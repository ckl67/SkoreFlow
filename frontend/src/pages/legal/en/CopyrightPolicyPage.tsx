import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function CopyrightPolicyPage() {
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
          SkoreFlow &mdash; Copyright Policy
        </h1>
        <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-500">
          Last updated: November 30, 2026
        </p>
      </header>

      {/* Body */}
      <div className="mt-8 space-y-8 text-sm leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            1. Purpose of SkoreFlow
          </h2>
          <p>
            SkoreFlow is a software application designed to help musicians
            manage their personal musical score collections.
          </p>
          <p>
            SkoreFlow does not provide, sell, license or operate a public
            catalogue of musical scores.
          </p>
          <p>
            The application provides technical tools for storing, organizing and
            annotating files uploaded by individual users.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            2. User Responsibility
          </h2>
          <p>
            Users are solely responsible for ensuring that they have the
            necessary rights or permissions to upload, reproduce and store their
            files.
          </p>
          <p>
            This includes musical scores, arrangements, editions, scans and
            other copyrighted materials.
          </p>
          <p>
            The fact that a musical composition is in the public domain does not
            necessarily mean that every edition or reproduction of that
            composition is free of copyright restrictions.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            3. Private User Content
          </h2>
          <p>SkoreFlow Cloud is designed for private and individual use.</p>
          <p>
            Uploaded files are associated with individual user accounts and are
            not intended to be publicly distributed through the service.
          </p>
          <p>
            SkoreFlow does not grant users permission to reproduce or distribute
            copyrighted material.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            4. Reporting Copyright Infringement
          </h2>
          <p>
            Copyright owners, rights holders and their authorized
            representatives may report suspected infringement.
          </p>
          <p>A notification should include:</p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>
              The name and contact details of the reporting person or
              organization.
            </li>
            <li>Identification of the copyrighted work concerned.</li>
            <li>
              Identification of the allegedly infringing file or content,
              including its location where possible.
            </li>
            <li>
              An explanation of the rights claimed and the alleged infringement.
            </li>
            <li>
              A statement confirming that the information provided is accurate
              and complete and that the reporting person is acting in good
              faith.
            </li>
          </ul>
          <p>Notifications may be submitted electronically to:</p>
          <p className="font-medium text-gray-800">
            {'Copyright Contact: '}
            <a
              href="mailto:contact@skoreflow.fr"
              className="text-indigo-600 hover:underline"
            >
              contact@skoreflow.fr
            </a>
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            5. Review and Action
          </h2>
          <p>
            SkoreFlow will review sufficiently detailed notifications and take
            appropriate action in accordance with applicable law.
          </p>
          <p>Depending on the circumstances, this may include:</p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>Requesting additional information.</li>
            <li>Restricting access to the relevant file.</li>
            <li>Removing the relevant content.</li>
            <li>
              Suspending an account in cases of serious or repeated violations.
            </li>
          </ul>
          <p>
            Where required by applicable law, notifications will be acknowledged
            and affected users will be informed of decisions and available
            remedies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            6. Repeat Infringement
          </h2>
          <p>
            Accounts repeatedly involved in copyright infringement may be
            suspended or terminated, subject to applicable law.
          </p>
        </section>

        <section className="space-y-2 border-t border-gray-100 pt-6">
          <h2 className="text-lg font-semibold text-gray-900">7. Contact</h2>
          <p>For copyright-related enquiries:</p>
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
