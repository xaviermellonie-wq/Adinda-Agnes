export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  calories: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Salad Ayam Panggang',
    image: '/placeholder.png',
    description:
      'Salad ini berisi dada ayam panggang, selada, tomat, mentimun, dan sedikit dressing minyak zaitun. Cocok untuk makan siang tinggi protein dan rendah lemak. Kaya serat dan vitamin dari berbagai sayuran segar.',
    shortDescription:
      'Dada ayam panggang, selada, tomat, mentimun, dan dressing minyak zaitun. Tinggi protein dan rendah lemak.',
    price: 45000,
    calories: '± 400–450 kalori',
  },
  {
    id: 2,
    name: 'Oatmeal Pisang dan Almond',
    image: '/placeholder.png',
    description:
      'Oatmeal mengandung serat yang baik untuk pencernaan. Pisang memberi energi, sedangkan almond menambahkan lemak sehat dan rasa kenyang lebih lama. Sarapan sempurna untuk memulai hari.',
    shortDescription:
      'Oatmeal kaya serat dengan pisang untuk energi dan almond untuk lemak sehat.',
    price: 35000,
    calories: '± 320–380 kalori',
  },
  {
    id: 3,
    name: 'Salmon, Nasi Merah, dan Brokoli',
    image: '/placeholder.png',
    description:
      'Salmon kaya omega-3 dan protein. Nasi merah memberikan karbohidrat kompleks, sedangkan brokoli mengandung vitamin dan mineral penting. Kombinasi sempurna untuk makan malam bergizi.',
    shortDescription:
      'Salmon panggang kaya omega-3 dengan nasi merah dan brokoli kukus penuh vitamin.',
    price: 75000,
    calories: '± 500–550 kalori',
  },
  {
    id: 4,
    name: 'Smoothie Bowl Berry',
    image: '/placeholder.png',
    description:
      'Smoothie bowl dibuat dari yogurt, buah berry, granola, dan chia seed. Menu ini segar, kaya antioksidan, dan cocok untuk sarapan atau camilan sehat. Rasa manis alami dari buah segar.',
    shortDescription:
      'Yogurt, buah berry, granola, dan chia seed. Segar, kaya antioksidan, cocok untuk sarapan.',
    price: 40000,
    calories: '± 350–420 kalori',
  },
  {
    id: 5,
    name: 'Avocado Toast dan Telur',
    image: '/placeholder.png',
    description:
      'Roti gandum, alpukat, dan telur memberikan kombinasi karbohidrat kompleks, lemak sehat, dan protein yang baik untuk energi pagi hari. Mudah dibuat dan mengenyangkan.',
    shortDescription:
      'Roti gandum dengan alpukat dan telur — karbohidrat kompleks, lemak sehat, dan protein.',
    price: 38000,
    calories: '± 300–350 kalori',
  },
  {
    id: 6,
    name: 'Greek Yogurt dengan Buah',
    image: '/placeholder.png',
    description:
      'Greek yogurt tinggi protein dan baik untuk pencernaan. Tambahan buah segar dan sedikit madu membuat rasanya lebih manis secara alami. Camilan sehat yang mudah disiapkan kapan saja.',
    shortDescription:
      'Greek yogurt tinggi protein dengan buah segar dan madu untuk rasa manis alami.',
    price: 30000,
    calories: '± 220–280 kalori',
  },
]

export default products
