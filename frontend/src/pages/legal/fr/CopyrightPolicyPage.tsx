//cspell: disable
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
          Retour à l&apos;accueil
        </Link>
      </div>

      {/* Document Header */}
      <header className="border-b border-gray-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
          SkoreFlow &mdash; Politique de droits d&apos;auteur
        </h1>
        <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-500">
          Dernière mise à jour : 30 novembre 2026
        </p>
      </header>

      {/* Body */}
      <div className="mt-8 space-y-8 text-sm leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            1. Objet de SkoreFlow
          </h2>
          <p>
            SkoreFlow est une application logicielle conçue pour aider les
            musiciens à gérer leurs collections personnelles de partitions
            musicales.
          </p>
          <p>
            SkoreFlow ne fournit, ne vend, ne concède sous licence et
            n&apos;exploite aucun catalogue public de partitions musicales.
          </p>
          <p>
            L&apos;application fournit des outils techniques permettant de
            stocker, d&apos;organiser et d&apos;annoter les fichiers téléversés
            par chaque utilisateur.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            2. Responsabilité de l&apos;utilisateur
          </h2>
          <p>
            Les utilisateurs sont seuls responsables de s&apos;assurer
            qu&apos;ils détiennent les droits ou autorisations nécessaires pour
            téléverser, reproduire et stocker leurs fichiers.
          </p>
          <p>
            Cela inclut les partitions musicales, arrangements, éditions, scans
            et autres contenus protégés par le droit d&apos;auteur.
          </p>
          <p>
            Le fait qu&apos;une composition musicale soit dans le domaine public
            ne signifie pas nécessairement que chaque édition ou reproduction de
            cette composition est exempte de restrictions liées au droit
            d&apos;auteur.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            3. Contenus privés des utilisateurs
          </h2>
          <p>SkoreFlow Cloud est conçu pour un usage privé et individuel.</p>
          <p>
            Les fichiers téléversés sont associés à des comptes utilisateurs
            individuels et ne sont pas destinés à être diffusés publiquement via
            le service.
          </p>
          <p>
            SkoreFlow n&apos;accorde aux utilisateurs aucune autorisation de
            reproduire ou de diffuser des œuvres protégées par le droit
            d&apos;auteur.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            4. Signalement d&apos;atteinte aux droits d&apos;auteur
          </h2>
          <p>
            Les auteurs, titulaires de droits et leurs représentants autorisés
            peuvent signaler toute atteinte présumée aux droits d&apos;auteur.
          </p>
          <p>Une notification doit comporter :</p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>
              Le nom et les coordonnées de la personne ou de l&apos;organisation
              à l&apos;origine du signalement.
            </li>
            <li>L&apos;identification de l&apos;œuvre protégée concernée.</li>
            <li>
              L&apos;identification du fichier ou du contenu prétendument
              illicite, y compris sa localisation lorsque cela est possible.
            </li>
            <li>
              Un exposé des droits invoqués et de l&apos;atteinte alléguée.
            </li>
            <li>
              Une déclaration attestant que les informations fournies sont
              exactes et complètes et que l&apos;auteur du signalement agit de
              bonne foi.
            </li>
          </ul>
          <p>
            Les notifications peuvent être transmises par voie électronique à :
          </p>
          <p className="font-medium text-gray-800">
            {'Contact droits d’auteur : '}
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
            5. Examen et mesures prises
          </h2>
          <p>
            SkoreFlow examinera les notifications suffisamment détaillées et
            prendra les mesures appropriées conformément au droit applicable.
          </p>
          <p>Selon les circonstances, ces mesures peuvent inclure :</p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>La demande d&apos;informations complémentaires.</li>
            <li>La restriction de l&apos;accès au fichier concerné.</li>
            <li>Le retrait du contenu concerné.</li>
            <li>
              La suspension d&apos;un compte en cas de manquements graves ou
              répétés.
            </li>
          </ul>
          <p>
            Lorsque le droit applicable l&apos;exige, un accusé de réception
            sera envoyé et les utilisateurs concernés seront informés des
            décisions prises ainsi que des voies de recours disponibles.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            6. Manquements répétés
          </h2>
          <p>
            Les comptes impliqués de manière répétée dans des atteintes aux
            droits d&apos;auteur pourront être suspendus ou clôturés, sous
            réserve du droit applicable.
          </p>
        </section>

        <section className="space-y-2 border-t border-gray-100 pt-6">
          <h2 className="text-lg font-semibold text-gray-900">7. Contact</h2>
          <p>Pour toute question relative aux droits d&apos;auteur :</p>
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
