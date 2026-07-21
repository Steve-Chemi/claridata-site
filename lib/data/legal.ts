import type { Locale } from "@/lib/i18n/config";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

type LegalContent = Record<Locale, LegalSection[]>;

/**
 * Contenus juridiques de travail.
 * ⚠ À compléter et faire vérifier juridiquement avant mise en production
 * (voir CDC §24) : SIREN, siège social, directeur de publication, hébergeur.
 */
export const legalNotice: LegalContent = {
  fr: [
    {
      heading: "Éditeur du site",
      paragraphs: [
        "CLARIDATA, société par actions simplifiée unipersonnelle (SASU).",
        "Siège social : [adresse à compléter avant mise en production].",
        "SIREN : [à compléter avant mise en production].",
        "Email : contact@claridata.fr",
        "Directeur de la publication : Steve Chemi.",
      ],
    },
    {
      heading: "Hébergement",
      paragraphs: [
        "Hébergeur : [à compléter selon l'hébergement retenu — nom, adresse, téléphone].",
      ],
    },
    {
      heading: "Propriété intellectuelle",
      paragraphs: [
        "L'ensemble des contenus du site claridata.fr (textes, visuels, logo, structure) est la propriété de CLARIDATA, sauf mention contraire. Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite préalable est interdite.",
        "Les marques et logos de technologies tierces citées sur ce site restent la propriété de leurs détenteurs respectifs.",
      ],
    },
    {
      heading: "Responsabilité",
      paragraphs: [
        "CLARIDATA s'efforce d'assurer l'exactitude des informations publiées sur ce site, sans pouvoir garantir leur exhaustivité ni leur actualité permanente. Les contenus sont fournis à titre informatif et ne constituent pas un engagement contractuel.",
      ],
    },
  ],
  en: [
    {
      heading: "Site publisher",
      paragraphs: [
        "CLARIDATA, a French single-shareholder simplified joint-stock company (SASU).",
        "Registered office: [to be completed before going live].",
        "Company registration (SIREN): [to be completed before going live].",
        "Email: contact@claridata.fr",
        "Publishing director: Steve Chemi.",
      ],
    },
    {
      heading: "Hosting",
      paragraphs: [
        "Hosting provider: [to be completed once hosting is chosen — name, address, phone].",
      ],
    },
    {
      heading: "Intellectual property",
      paragraphs: [
        "All content on claridata.fr (texts, visuals, logo, structure) is the property of CLARIDATA unless stated otherwise. Any reproduction, representation or distribution, in whole or in part, without prior written authorization is prohibited.",
        "Third-party technology brands and logos mentioned on this site remain the property of their respective owners.",
      ],
    },
    {
      heading: "Liability",
      paragraphs: [
        "CLARIDATA strives to keep the information on this site accurate but cannot guarantee its completeness or that it is permanently up to date. Content is provided for information purposes and does not constitute a contractual commitment.",
      ],
    },
  ],
};

export const privacyPolicy: LegalContent = {
  fr: [
    {
      heading: "Données collectées",
      paragraphs: [
        "Le site claridata.fr collecte des données personnelles dans deux situations : lorsque vous remplissez le formulaire de contact (nom, entreprise, email, téléphone et informations facultatives sur votre projet) et lorsque vous prenez rendez-vous via le calendrier de réservation (données traitées par Google Calendar).",
      ],
    },
    {
      heading: "Finalités du traitement",
      paragraphs: [
        "Les données collectées sont utilisées exclusivement pour répondre à votre demande de contact, organiser le rendez-vous sollicité et assurer le suivi de la relation commerciale qui pourrait en découler. Elles ne font l'objet d'aucune cession ni d'aucun partage à des fins commerciales avec des tiers.",
      ],
    },
    {
      heading: "Durée de conservation",
      paragraphs: [
        "Les données issues du formulaire de contact sont conservées pendant la durée nécessaire au traitement de la demande, puis au maximum 3 ans après le dernier contact, conformément aux recommandations de la CNIL pour la prospection commerciale.",
      ],
    },
    {
      heading: "Vos droits",
      paragraphs: [
        "Conformément au Règlement général sur la protection des données (RGPD) et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation et d'opposition sur vos données personnelles.",
        "Pour exercer ces droits, écrivez à contact@claridata.fr. Vous disposez également du droit d'introduire une réclamation auprès de la CNIL (cnil.fr).",
      ],
    },
    {
      heading: "Services tiers",
      paragraphs: [
        "La prise de rendez-vous s'appuie sur Google Calendar, dont l'utilisation est soumise à la politique de confidentialité de Google. Les liens vers LinkedIn renvoient vers un service tiers soumis à sa propre politique.",
        "Ce document devra être vérifié juridiquement avant la mise en production du site.",
      ],
    },
  ],
  en: [
    {
      heading: "Data collected",
      paragraphs: [
        "The claridata.fr website collects personal data in two situations: when you fill in the contact form (name, company, email, phone and optional project information) and when you book an appointment through the booking calendar (data processed by Google Calendar).",
      ],
    },
    {
      heading: "Purposes of processing",
      paragraphs: [
        "The data collected is used exclusively to respond to your enquiry, organize the requested appointment and follow up on any resulting business relationship. It is never sold or shared with third parties for commercial purposes.",
      ],
    },
    {
      heading: "Retention period",
      paragraphs: [
        "Data from the contact form is kept for as long as needed to process the request, then for a maximum of 3 years after the last contact, in line with the French data protection authority (CNIL) recommendations.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: [
        "Under the General Data Protection Regulation (GDPR), you have the right to access, rectify, erase, restrict and object to the processing of your personal data.",
        "To exercise these rights, write to contact@claridata.fr. You may also lodge a complaint with the French supervisory authority, the CNIL (cnil.fr).",
      ],
    },
    {
      heading: "Third-party services",
      paragraphs: [
        "Appointment booking relies on Google Calendar, the use of which is subject to Google's privacy policy. Links to LinkedIn lead to a third-party service governed by its own policy.",
        "This document must be legally reviewed before the site goes live.",
      ],
    },
  ],
};

export const cookiesPolicy: LegalContent = {
  fr: [
    {
      heading: "Utilisation des cookies",
      paragraphs: [
        "Le site claridata.fr n'utilise actuellement aucun cookie de suivi publicitaire ni de mesure d'audience tierce.",
        "Une seule information est stockée localement dans votre navigateur (localStorage) : votre préférence de thème clair ou sombre. Cette information reste sur votre appareil, n'est transmise à aucun serveur et ne permet pas de vous identifier.",
      ],
    },
    {
      heading: "Services tiers",
      paragraphs: [
        "Lorsque vous utilisez le calendrier de prise de rendez-vous, Google peut déposer ses propres cookies conformément à sa politique. Nous vous invitons à consulter la politique de confidentialité de Google pour en savoir plus.",
        "Si des outils de mesure d'audience venaient à être ajoutés, cette page serait mise à jour et un bandeau de consentement serait mis en place conformément aux recommandations de la CNIL.",
      ],
    },
  ],
  en: [
    {
      heading: "Use of cookies",
      paragraphs: [
        "The claridata.fr website currently uses no advertising or third-party analytics cookies.",
        "Only one piece of information is stored locally in your browser (localStorage): your light or dark theme preference. It stays on your device, is never sent to any server and cannot identify you.",
      ],
    },
    {
      heading: "Third-party services",
      paragraphs: [
        "When you use the appointment booking calendar, Google may set its own cookies in accordance with its policy. Please refer to Google's privacy policy for more information.",
        "Should audience measurement tools be added in the future, this page will be updated and a consent banner deployed in accordance with CNIL recommendations.",
      ],
    },
  ],
};
