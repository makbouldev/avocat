import { pages } from './pages'
import { Ear, Handshake, ListChecks, Scale, ShieldCheck } from 'lucide-react'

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
  call: { title: 'Contacter le cabinet', body: 'Le numéro du cabinet est en attente de configuration. Consultez la rubrique Contact pour connaître les moyens de joindre le cabinet.', contact: true },
  legal: { title: 'Mentions légales', body: 'Cabinet El Amrani, Casablanca, Maroc. Les coordonnées de l’éditeur et de l’hébergeur seront complétées avant la mise en ligne.' },
  privacy: { title: 'Politique de confidentialité', body: 'Les coordonnées et le message saisis dans le formulaire servent à traiter votre demande et à vous répondre. Le formulaire les transmet au service de contact du cabinet lorsque celui-ci est configuré et que vous validez l’envoi. Pour toute question sur vos données, utilisez les coordonnées indiquées dans la rubrique Contact.' },
}
