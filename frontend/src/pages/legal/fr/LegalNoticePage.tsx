//cspell: disable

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
          Retour à l&apos;accueil
        </Link>
      </div>

      {/* Document Header */}
      <header className="border-b border-gray-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
          SkoreFlow &mdash; Mentions légales
        </h1>
        <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-500">
          Dernière mise à jour : 30 novembre 2026
        </p>
      </header>

      {/* Body */}
      <div className="mt-8 space-y-8 text-sm leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Éditeur du site
          </h2>
          <p>SkoreFlow est édité par :</p>
          <dl className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-x-4 gap-y-2 rounded-lg border border-gray-200 bg-gray-50/70 p-4 text-xs sm:text-sm">
            <dt className="font-semibold text-gray-900">
              Christian Klugesherz :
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
          <h2 className="text-lg font-semibold text-gray-900">Hébergeur</h2>
          <p>Le service SkoreFlow Cloud est hébergé par :</p>
          <div className="rounded-lg border border-gray-200 bg-gray-50/70 p-4 text-xs sm:text-sm space-y-1">
            <p className="font-semibold text-gray-900">OVH SAS</p>
            <p className="text-gray-700">2 rue Kellermann</p>
            <p className="text-gray-700">59100 Roubaix</p>
            <p className="text-gray-700">France</p>
            <p className="pt-1">
              Site web :{' '}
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
            L&apos;infrastructure d&apos;hébergement effective et la
            localisation des données dépendent du service OVHcloud et du centre
            de données sélectionnés.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Description du service
          </h2>
          <p>
            SkoreFlow est une application logicielle conçue pour la gestion
            privée, l&apos;organisation et l&apos;annotation de collections
            personnelles de partitions musicales.
          </p>
          <p>
            Le service est proposé sous forme d&apos;application hébergée et
            peut également être distribué sous forme de logiciel installé de
            manière autonome, sous réserve d&apos;une licence logicielle
            distincte.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Propriété intellectuelle
          </h2>
          <p>
            Sauf mention contraire, le logiciel SkoreFlow, son design, son
            identité visuelle et ses contenus originaux sont protégés par les
            lois applicables en matière de propriété intellectuelle.
          </p>
        </section>

        <section className="space-y-2 border-t border-gray-100 pt-6">
          <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
          <p>Pour toute question juridique ou d&apos;ordre général :</p>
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
