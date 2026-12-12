export type Service = {
  id: string
  index: string
  title: string
  tag: string
  description: string
  image: string
  alt: string
}

export const services: Service[] = [
  {
    id: 'varmala',
    index: '01',
    title: 'Varmala Preservation',
    tag: 'Weddings',
    description:
      'Wedding garlands preserved petal by petal inside crystal-clear resin domes and framed heirlooms — the first promise of a lifetime, kept forever.',
    image: '/images/2.jpeg',
    alt: 'Wedding varmala flowers preserved inside a clear resin dome',
  },
  {
    id: 'baby',
    index: '02',
    title: 'Baby First Memories',
    tag: 'New beginnings',
    description:
      'A first lock of hair, a hospital bracelet, tiny footprints — the smallest details of the biggest day, sealed in glass-like resin.',
    image: '/images/3.jpeg',
    alt: 'Baby keepsake memories preserved in a resin frame',
  },
  {
    id: 'flowers',
    index: '03',
    title: 'Flower Preservation',
    tag: 'Bouquets',
    description:
      'Bouquets, corsages and garden blooms dried with care, so their colour and shape stay exactly as they were on the day they were given.',
    image: '/images/4.jpeg',
    alt: 'Dried bouquet flowers preserved in resin',
  },
  {
    id: 'jewellery',
    index: '04',
    title: 'Custom Jewellery',
    tag: 'Wearable',
    description:
      'Earrings, pendants and bracelets with real dried flowers suspended inside — memories you can wear every single day.',
    image: '/images/5.jpeg',
    alt: 'Resin jewellery with real dried flowers inside',
  },
  {
    id: 'keychains',
    index: '05',
    title: 'Resin Keychains',
    tag: 'Small treasures',
    description:
      'Tiny keepsakes with pressed petals, initials or meaningful charms — a small, everyday reminder of someone or somewhere you love.',
    image: '/images/6.jpeg',
    alt: 'Resin keychains with dried petals and initials',
  },
  {
    id: 'photo',
    index: '06',
    title: 'Photo Encapsulation',
    tag: 'Photographs',
    description:
      'Printed and polaroid memories preserved in glossy resin blocks and coasters, protected from fading, moisture and time.',
    image: '/images/7.jpeg',
    alt: 'Photograph encapsulated in a clear resin block',
  },
]