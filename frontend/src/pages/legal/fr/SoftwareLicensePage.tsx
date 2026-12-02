//cspell: disable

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
          Retour à l&apos;accueil
        </Link>
      </div>

      {/* Document Header */}
      <header className="border-b border-gray-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
          SkoreFlow &mdash; Licence logicielle
        </h1>
        <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-500">
          État de l&apos;édition auto-hébergée
        </p>
      </header>

      {/* Body */}
      <div className="mt-8 space-y-6 text-sm leading-relaxed">
        {/* Status Banner */}
        <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/70 p-4 text-amber-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p className="font-medium">
            L&apos;édition auto-hébergée de SkoreFlow est actuellement en cours
            de développement.
          </p>
        </div>

        <section className="space-y-4">
          <p>
            <strong className="font-semibold text-gray-900">
              La distribution de l&apos;édition auto-hébergée est prévue à titre
              gratuit.
            </strong>
          </p>
          <p>
            Le logiciel sera mis à disposition sous une licence distincte
            définissant les conditions d&apos;utilisation, d&apos;installation,
            de copie, de modification et de redistribution.
          </p>
          <p>
            Sauf autorisation expresse prévue par cette licence, aucun droit de
            modifier, redistribuer, concéder en sous-licence ou exploiter
            commercialement le logiciel n&apos;est accordé.
          </p>
          <p>
            Les droits d&apos;auteur et autres droits de propriété
            intellectuelle restent la propriété de leurs titulaires respectifs,
            sous réserve des licences tierces régissant les composants intégrés.
          </p>
          <p>
            Une licence logicielle complète sera publiée avant que
            l&apos;édition auto-hébergée ne soit mise à disposition pour
            distribution.
          </p>
        </section>
      </div>
    </article>
  );
}
