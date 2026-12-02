//cspell: disable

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
          Retour à l&apos;accueil
        </Link>
      </div>

      {/* Document Header */}
      <header className="border-b border-gray-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
          SkoreFlow &mdash; Conditions d&apos;utilisation
        </h1>
        <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-500">
          Date d&apos;entrée en vigueur : décembre 2026
        </p>
      </header>

      {/* Body */}
      <div className="mt-8 space-y-8 text-sm leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            1. À propos de SkoreFlow
          </h2>
          <p>
            SkoreFlow est une application logicielle conçue pour aider les
            musiciens à gérer, organiser, stocker et annoter leurs collections
            personnelles de partitions musicales.
          </p>
          <p>
            L&apos;application est proposée selon deux modèles de distribution
            distincts :
          </p>
          <ul className="list-disc space-y-2 pl-5 text-gray-600">
            <li>
              <strong className="font-semibold text-gray-800">
                SkoreFlow Cloud :
              </strong>{' '}
              un service hébergé exploité par l&apos;éditeur.
            </li>
            <li>
              <strong className="font-semibold text-gray-800">
                SkoreFlow Self-hosted :
              </strong>{' '}
              une version installée de manière indépendante, soumise à une
              licence logicielle distincte.
            </li>
          </ul>
          <p>
            SkoreFlow n&apos;exploite aucun catalogue public de partitions
            musicales et ne vend ni ne fournit d&apos;œuvres musicales.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            2. Acceptation des présentes conditions
          </h2>
          <p>
            En créant un compte ou en utilisant SkoreFlow Cloud, les
            utilisateurs acceptent les présentes conditions d&apos;utilisation.
          </p>
          <p>
            Les utilisateurs qui n&apos;acceptent pas ces conditions ne doivent
            pas utiliser le service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            3. Comptes utilisateurs
          </h2>
          <p>Les utilisateurs sont responsables de :</p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>Fournir des informations d&apos;inscription exactes.</li>
            <li>Préserver la confidentialité de leurs identifiants.</li>
            <li>Protéger l&apos;accès à leurs comptes.</li>
            <li>Signaler tout accès non autorisé suspecté.</li>
          </ul>
          <p>
            Les utilisateurs ne doivent pas accéder au compte ou à la
            bibliothèque personnelle d&apos;un autre utilisateur sans
            autorisation.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            4. Contenus des utilisateurs et droits d&apos;auteur
          </h2>
          <p>
            Les utilisateurs demeurent responsables des contenus qu&apos;ils
            téléversent, stockent ou gèrent via SkoreFlow.
          </p>
          <p>
            Les utilisateurs doivent s&apos;assurer qu&apos;ils disposent des
            droits, licences ou autorisations légales nécessaires pour
            reproduire et stocker leurs fichiers téléversés.
          </p>
          <p>
            SkoreFlow n&apos;accorde aucun droit d&apos;auteur, de reproduction
            ou de diffusion sur les œuvres musicales ou documents.
          </p>
          <p>
            Les utilisateurs doivent respecter les lois applicables en matière
            de droit d&apos;auteur et de propriété intellectuelle.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            5. Stockage privé
          </h2>
          <p>
            SkoreFlow Cloud est conçu pour la gestion individuelle et privée des
            partitions musicales.
          </p>
          <p>
            Les fichiers téléversés par les utilisateurs ne sont pas destinés à
            être publiés dans un catalogue public ni mis à la disposition
            d&apos;autres utilisateurs.
          </p>
          <p>
            Chaque utilisateur est responsable du respect des restrictions
            d&apos;accès associées à son compte.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            6. Activités interdites
          </h2>
          <p>Les utilisateurs ne doivent pas :</p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>Téléverser ou stocker des contenus illicites.</li>
            <li>
              Porter atteinte aux droits de propriété intellectuelle de tiers.
            </li>
            <li>
              Tenter d&apos;accéder aux fichiers ou au compte d&apos;un autre
              utilisateur.
            </li>
            <li>
              Contourner les restrictions techniques de sécurité ou de stockage.
            </li>
            <li>
              Porter atteinte à la sécurité, à l&apos;intégrité ou à la
              disponibilité du service.
            </li>
            <li>Utiliser SkoreFlow à des fins illicites.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            7. Limites de stockage et d&apos;utilisation
          </h2>
          <p>
            SkoreFlow peut imposer des quotas de stockage et des limites
            techniques d&apos;utilisation.
          </p>
          <p>Les limites applicables seront affichées au sein du service.</p>
          <p>
            SkoreFlow pourra proposer à l&apos;avenir des formules
            d&apos;abonnement supplémentaires ou des fonctionnalités payantes.
          </p>
          <p>
            Tout futur service payant fera l&apos;objet d&apos;une tarification
            clairement communiquée et de conditions contractuelles applicables
            avant l&apos;achat.
          </p>
          <p>
            Aucun paiement n&apos;est requis dans le cadre de la version
            gratuite actuellement proposée.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            8. Disponibilité du service et protection des données
          </h2>
          <p>
            SkoreFlow mettra en œuvre des efforts raisonnables pour maintenir la
            disponibilité et la sécurité de son service hébergé.
          </p>
          <p>
            Toutefois, une disponibilité continue et une conservation absolue
            des données ne peuvent être garanties.
          </p>
          <p>
            Les utilisateurs sont invités à conserver des sauvegardes
            indépendantes de leurs fichiers importants.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            9. Signalements de contenus et réclamations pour atteinte aux droits
            d&apos;auteur
          </h2>
          <p>
            Les utilisateurs et les tiers peuvent signaler tout contenu
            soupçonné d&apos;être illicite ou de porter atteinte à des droits de
            propriété intellectuelle.
          </p>
          <p>
            Les signalements seront examinés conformément au droit applicable et
            à la politique de droits d&apos;auteur de SkoreFlow.
          </p>
          <p>
            Le cas échéant, l&apos;accès au contenu concerné pourra être
            restreint ou supprimé.
          </p>
          <p>
            Les utilisateurs affectés par ces décisions seront informés des
            motifs et des voies de contestation disponibles, lorsque la loi
            l&apos;exige.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            10. Suspension et résiliation
          </h2>
          <p>SkoreFlow peut restreindre ou suspendre un compte en cas de :</p>
          <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
            <li>Violations graves ou répétées des présentes conditions.</li>
            <li>Tentatives d&apos;accès non autorisées.</li>
            <li>Menaces pour la sécurité.</li>
            <li>
              Obligations légales ou injonctions valides d&apos;autorités
              compétentes.
            </li>
          </ul>
          <p>
            Dans la mesure où cela est raisonnablement possible et légalement
            permis, l&apos;utilisateur sera informé des motifs.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            11. Clôture du compte et suppression des données
          </h2>
          <p>
            Les utilisateurs peuvent demander la clôture de leur compte et la
            suppression des données personnelles associées.
          </p>
          <p>
            La suppression sera effectuée conformément aux obligations légales
            applicables et à la politique de confidentialité de SkoreFlow.
          </p>
          <p>
            Certaines informations peuvent être conservées lorsque la loi
            l&apos;exige ou lorsque cela est nécessaire à la constatation, à
            l&apos;exercice ou à la défense de droits en justice.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            12. Modifications du service et des présentes conditions
          </h2>
          <p>SkoreFlow peut évoluer au fil du temps.</p>
          <p>
            Les modifications importantes apportées aux présentes conditions
            seront communiquées aux utilisateurs lorsque la loi l&apos;exige.
          </p>
          <p>
            La version mise à jour et sa date d&apos;entrée en vigueur seront
            publiées sur le site web.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            13. Droit applicable
          </h2>
          <p>
            Les présentes conditions sont régies par le droit français, sous
            réserve des dispositions impératives du droit de la consommation
            applicable.
          </p>
          <p>
            Lorsqu&apos;un utilisateur a la qualité de consommateur, les droits
            et protections impératifs prévus par la loi applicable demeurent
            inchangés.
          </p>
        </section>

        <section className="space-y-2 border-t border-gray-100 pt-6">
          <h2 className="text-lg font-semibold text-gray-900">14. Contact</h2>
          <p>Pour toute question relative aux présentes conditions :</p>
          <p>
            {'Vous pouvez envoyer un e-mail à : '}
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
