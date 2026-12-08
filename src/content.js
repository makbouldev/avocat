import { pages } from './pages'
import { cabinet } from './contactConfig'
import {
  Ear, Handshake, ListChecks, Scale, ShieldCheck,
  Gavel, Clock3, Lock, HeartHandshake,
  PhoneCall, ClipboardList, Route,
} from 'lucide-react'

export const expertiseSection = {
  label: 'Nos expertises',
  title: 'Des domaines d’expertise au service de vos intérêts',
}

const suppliedOffice = Object.values(import.meta.glob('/public/images/cabinet-office.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}))[0]

export const cabinetSection = {
  label: 'À propos',
  title: 'Le Cabinet El Amrani',
  description: 'À Casablanca, le Cabinet El Amrani conseille les particuliers et les entreprises et les accompagne dans leurs démarches juridiques.',
  image: {
    src: suppliedOffice || '/images/bureau-juridique.webp',
    alt: 'Balance de justice et ouvrages juridiques dans un bureau',
    width: suppliedOffice ? undefined : 780,
    height: suppliedOffice ? undefined : 339,
  },
  values: [
    { title: 'Rigueur', icon: ListChecks },
    { title: 'Confidentialité', icon: ShieldCheck },
    { title: 'Accompagnement personnalisé', icon: Handshake },
  ],
  action: 'Découvrir le cabinet',
  panel: {
    title: 'Notre manière de travailler',
    body: 'Le premier échange permet de comprendre votre situation et de cerner vos attentes. Le cabinet vous présente ensuite les démarches envisageables et convient avec vous des modalités de son intervention.',
    contact: true,
  },
}

export const whyChooseSection = {
  label: 'Pourquoi le cabinet',
  title: 'Un cabinet à vos côtés, à chaque étape',
  description: 'Le Cabinet El Amrani met l’exigence et la discrétion au service de chaque dossier, pour les particuliers comme pour les entreprises.',
  reasons: [
    { icon: Gavel, title: 'Expertise pluridisciplinaire', body: 'Du droit des affaires au droit de la famille, une lecture juridique complète de votre situation.' },
    { icon: Clock3, title: 'Réactivité et disponibilité', body: 'Des échanges clairs et un suivi attentif, pour avancer sans incertitude sur vos démarches.' },
    { icon: Lock, title: 'Confidentialité absolue', body: 'Vos informations et vos documents sont traités avec la plus stricte discrétion.' },
    { icon: HeartHandshake, title: 'Accompagnement sur mesure', body: 'Une stratégie adaptée à vos objectifs, expliquée à chaque étape de l’intervention.' },
  ],
}

export const processSection = {
  label: 'Notre méthode',
  title: 'Comment se déroule votre accompagnement',
  description: 'Une démarche simple et transparente, du premier contact jusqu’au suivi de votre dossier.',
  steps: [
    { icon: PhoneCall, title: 'Premier contact', body: 'Vous exposez votre situation lors d’un premier échange confidentiel, en toute simplicité.' },
    { icon: ClipboardList, title: 'Analyse du dossier', body: 'Le cabinet étudie les éléments, identifie les enjeux et les démarches envisageables.' },
    { icon: Route, title: 'Stratégie et plan d’action', body: 'Vous recevez une stratégie claire, avec les étapes, les délais et les modalités d’intervention.' },
    { icon: Handshake, title: 'Accompagnement et suivi', body: 'Le cabinet vous représente et vous tient informé jusqu’à la résolution de votre dossier.' },
  ],
}

export const callBand = {
  label: 'Besoin d’un conseil rapide ?',
  title: 'Appelez le cabinet dès maintenant',
  description: 'Un échange téléphonique permet souvent d’y voir plus clair sur vos droits et vos options.',
  phone: cabinet.phone,
  phoneLink: cabinet.phoneLink,
  callLabel: 'Appeler le cabinet',
}

export const faqSection = {
  label: 'Questions fréquentes',
  title: 'Vous vous posez une question ?',
  description: 'Les réponses aux questions les plus courantes avant un premier rendez-vous.',
  items: [
    { q: 'Comment se déroule le premier rendez-vous ?', a: 'Le premier échange permet de comprendre votre situation et de cerner vos attentes. Le cabinet vous présente ensuite les démarches envisageables et les modalités de son intervention.' },
    { q: 'Comment sont fixés les honoraires ?', a: 'Les modalités d’accompagnement et les honoraires sont précisés avec vous dès le premier échange, en fonction du périmètre et de la nature de l’intervention.' },
    { q: 'Mes informations restent-elles confidentielles ?', a: 'Oui. L’ensemble des informations et documents que vous confiez au cabinet sont traités avec la plus stricte confidentialité.' },
    { q: 'Dans quels domaines le cabinet intervient-il ?', a: 'Le cabinet intervient notamment en droit des affaires, droit immobilier, droit de la famille, droit du travail, contentieux et conseil juridique.' },
    { q: 'Comment prendre rendez-vous ?', a: 'Vous pouvez appeler le cabinet ou remplir le formulaire de contact. Le cabinet revient vers vous pour convenir d’un premier échange.' },
  ],
}

export const trustSection = {
  commitments: [
    { label: 'Écoute attentive', icon: Ear },
    { label: 'Confidentialité', icon: ShieldCheck },
    { label: 'Rigueur juridique', icon: Scale },
  ],
  title: 'Parlons de votre situation juridique.',
  description: 'Contactez le cabinet pour échanger sur votre situation et identifier un accompagnement adapté à vos besoins.',
  contactLabel: 'Contacter le cabinet',
}

export const testimonials = __PUBLIC_TESTIMONIALS__

const [homeLink, cabinetLink, expertiseLink, contactLink] = pages
export const navigation = [
  ...[homeLink, cabinetLink, expertiseLink].map(({ label, href }) => ({ title: label, href })),
  { title: 'Honoraires', panel: 'fees' },
  ...(testimonials.length > 0 ? [{ title: 'Témoignages', href: '/#temoignages' }] : []),
  { title: contactLink.label, href: contactLink.href },
]

export const panels = {
  fees: { title: 'Honoraires', body: 'Le premier échange permet de préciser votre besoin et le périmètre de l’intervention. Les modalités d’accompagnement et les honoraires sont abordés avec vous à cette occasion.', contact: true },
  call: { title: 'Contacter le cabinet', body: 'Vous pouvez joindre le cabinet par téléphone au ' + (cabinet.phone || '') + ' ou utiliser le formulaire de contact pour préparer votre demande.', contact: true },
  legal: { title: 'Mentions légales', body: 'Cabinet El Amrani, Casablanca, Maroc. Les coordonnées de l’éditeur et de l’hébergeur seront complétées avant la mise en ligne.' },
  privacy: { title: 'Politique de confidentialité', body: 'Les coordonnées et le message saisis dans le formulaire servent à traiter votre demande et à vous répondre. Le formulaire les transmet au service de contact du cabinet lorsque celui-ci est configuré et que vous validez l’envoi. Pour toute question sur vos données, utilisez les coordonnées indiquées dans la rubrique Contact.' },
}
