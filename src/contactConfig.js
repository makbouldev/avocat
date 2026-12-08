const env = import.meta.env
const phone = env.VITE_CABINET_PHONE?.trim() || '+212 771-014447'
const email = env.VITE_CABINET_EMAIL?.trim() || 'fatimazahra20033@gmail.com'
const whatsapp = env.VITE_CABINET_WHATSAPP?.trim() || '+212 771-014447'
const endpoint = env.VITE_CABINET_CONTACT_ENDPOINT?.trim() || ''
const phoneNumber = phone.replace(/[\s().-]/g, '')
const whatsappNumber = whatsapp.replace(/[\s().-]/g, '')

export const cabinet = {
  location: 'Casablanca, Maroc',
  city: 'Casablanca',
  countryCode: 'MA',
  address: env.VITE_CABINET_ADDRESS?.trim() || '',
  hours: env.VITE_CABINET_HOURS?.trim() || 'Lun – Ven : 9h – 18h',
  phone,
  phoneLink: /^\+?\d{6,15}$/.test(phoneNumber) ? 'tel:' + phoneNumber : '',
  email,
  emailLink: /^[^@\s?&#]+@[^@\s?&#]+\.[^@\s?&#]+$/.test(email) ? 'mailto:' + email : '',
  whatsappLink: /^\+[1-9]\d{6,14}$/.test(whatsappNumber)
    ? 'https://wa.me/' + whatsappNumber.slice(1)
    : '',
  contactEndpoint: /^(?:\/(?![\/\\])|https:\/\/[^/\s]+)/.test(endpoint) ? endpoint : '',
}
