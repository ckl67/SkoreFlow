//cspell: disable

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
          Retour à l&apos;accueil
        </Link>
      </div>

      {/* Document Header */}
      <header className="border-b border-gray-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
          SkoreFlow &mdash; Politique de confidentialité
        </h1>
        <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-500">
          Dernière mise à jour : 30 novembre 2026
        </p>
      </header>

      {/* Body */}
      <div className="mt-8 space-y-8 text-sm leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            1. Introduction
          </h2>
          <p>
            La présente politique de confidentialité explique comment les
            données à caractère personnel sont traitées lorsque les utilisateurs
            accèdent à SkoreFlow Cloud et l&apos;utilisent.
          </p>
          <p>
            SkoreFlow est exploité par une personne physique établie en France.
          </p>
          <div className="rounded-lg border border-gray-200 bg-gray-50/70 p-4 text-xs text-gray-700 space-y-1">
            <p>
              <strong className="font-semibold text-gray-900">
                Responsable de traitement : Christian Klugesherz
              </strong>
            </p>
            <p>
              <strong className="font-semibold text-gray-900">
                {'Contact : '}
              </strong>
              <a
                href="https://www.ovhcloud.com/fr/contact/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-indigo-600 hover:underline"
              >
                contact@skoreflow.fr
              </a>
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            2. Données personnelles traitées
          </h2>
          <p>
            Selon la manière dont les utilisateurs interagissent avec SkoreFlow,
            les catégories de données suivantes peuvent être traitées :
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>
              Les informations de compte, notamment l&apos;adresse e-mail et
              l&apos;identifiant utilisateur.
            </li>
            <li>Les informations d&apos;authentification et de sécurité.</li>
            <li>Les informations du profil utilisateur.</li>
            <li>
              Les fichiers de partitions musicales téléversés par les
              utilisateurs.
            </li>
            <li>Les annotations personnelles et les métadonnées associées.</li>
            <li>Les journaux techniques et informations de diagnostic.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            3. Finalités du traitement
          </h2>
          <p>
            Les données personnelles peuvent être traitées aux fins suivantes :
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>Créer et gérer les comptes utilisateurs.</li>
            <li>Fournir l&apos;accès à SkoreFlow Cloud.</li>
            <li>
              Stocker et récupérer les fichiers téléversés par les utilisateurs.
            </li>
            <li>
              Gérer les bibliothèques personnelles de partitions et les
              annotations.
            </li>
            <li>Assurer la sécurité de l&apos;application.</li>
            <li>Diagnostiquer les problèmes techniques.</li>
            <li>Répondre aux demandes d&apos;assistance et juridiques.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            4. Bases légales
          </h2>
          <p>
            Selon l&apos;activité de traitement concernée, les données
            personnelles peuvent être traitées sur le fondement :
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>
              De l&apos;exécution d&apos;un contrat ou de mesures
              précontractuelles prises à la demande de l&apos;utilisateur.
            </li>
            <li>Du respect d&apos;obligations légales.</li>
            <li>
              D&apos;intérêts légitimes, notamment la sécurité du service et la
              prévention des abus.
            </li>
            <li>Du consentement, lorsque la loi l&apos;exige.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            5. Hébergement des données et prestataires
          </h2>
          <p>
            SkoreFlow Cloud est hébergé sur une infrastructure fournie par
            OVHcloud.
          </p>
          <p>
            OVHcloud peut traiter des données personnelles pour le compte de
            l&apos;exploitant du service dans le cadre de ses prestations
            d&apos;hébergement.
          </p>
          <p>
            D&apos;autres prestataires peuvent intervenir dans le fonctionnement
            de l&apos;application, tels que des fournisseurs d&apos;envoi
            d&apos;e-mails.
          </p>
          <p>
            Les prestataires concernés et les modalités de traitement associées
            seront documentés à mesure de l&apos;évolution du service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            6. Conservation des données
          </h2>
          <p>
            Les données personnelles sont conservées uniquement pendant la durée
            nécessaire aux finalités pour lesquelles elles ont été collectées,
            sous réserve des obligations légales de conservation applicables.
          </p>
          <p>
            Les durées de conservation spécifiques seront déterminées selon le
            type de données et sa finalité.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            7. Sécurité des données
          </h2>
          <p>
            SkoreFlow met en œuvre des mesures techniques et organisationnelles
            appropriées visant à protéger les données personnelles contre tout
            accès non autorisé, toute altération, divulgation ou destruction.
          </p>
          <p>
            Aucun service reposant sur Internet ne peut garantir une sécurité
            absolue.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            8. Droits des utilisateurs
          </h2>
          <p>
            Dans les conditions prévues par la loi applicable, les utilisateurs
            disposent des droits suivants :
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>Accéder à leurs données personnelles.</li>
            <li>Demander la rectification des données inexactes.</li>
            <li>Demander l&apos;effacement des données personnelles.</li>
            <li>Demander la limitation du traitement.</li>
            <li>S&apos;opposer à certains traitements.</li>
            <li>
              Demander la portabilité des données lorsque cela est applicable.
            </li>
            <li>
              Retirer leur consentement lorsque le traitement repose sur
              celui-ci.
            </li>
          </ul>
          <p>Les demandes peuvent être adressées à :</p>

          <p>
            Les utilisateurs peuvent également introduire une réclamation auprès
            de la Commission Nationale de l&apos;Informatique et des Libertés
            (CNIL).
          </p>
          <p>
            Site web :{' '}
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
            9. Cookies et technologies similaires
          </h2>
          <p>
            SkoreFlow peut utiliser des technologies nécessaires à
            l&apos;authentification, à la sécurité et au fonctionnement de
            l&apos;application.
          </p>
          <p>
            Toute technologie supplémentaire de mesure d&apos;audience ou
            publicitaire fera l&apos;objet d&apos;une documentation distincte et
            sera mise en œuvre conformément aux exigences applicables en matière
            de consentement.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            10. Modifications de la présente politique
          </h2>
          <p>
            La présente politique de confidentialité peut être mise à jour afin
            de refléter les évolutions de l&apos;application, de son
            infrastructure ou de la législation applicable.
          </p>
          <p>
            Les modifications importantes seront communiquées aux utilisateurs
            lorsque la loi l&apos;exige.
          </p>
        </section>

        <section className="space-y-2 border-t border-gray-100 pt-6">
          <h2 className="text-lg font-semibold text-gray-900">11. Contact</h2>
          <p>Pour toute question relative à la confidentialité :</p>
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
