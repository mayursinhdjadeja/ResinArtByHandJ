export const orderMessage =
  'Hello! I would like to order a custom resin art piece. Please share the details.'

export const site = {
  brand: 'Resin Art by H and J',
  tagline: 'Memory preservation studio',
  whatsappNumber: '918780462486',
  whatsappLink(message: string = orderMessage): string {
    return `https://wa.me/918780462486?text=${encodeURIComponent(message)}`
  },
  phoneDisplay: '+91 87804 62486',
  phoneHref: 'tel:+918780462486',
  email: 'Resin.art.byhandj297@gmail.com',
  instagramUrl: 'https://www.instagram.com/resin_by_h_j',
  instagramHandle: '@resin_by_h_j',
  founder: 'Ar. Hitkaransinh G. Vaghela',
  developer: {
    name: 'Mayursinh D Jadeja',
    email: 'mayursinhdjadeja01@gmail.com',
    phoneDisplay: '+91 99746 97972',
    phoneHref: 'tel:+919974697972',
    instagramUrl: 'https://www.instagram.com/mayursinhdjadeja',
    instagramHandle: '@mayursinhdjadeja',
  },
}s