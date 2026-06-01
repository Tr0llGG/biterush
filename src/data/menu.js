export const CATEGORIES = [
  { id: 'burgers', title: 'Бургеры', icon: '🍔' },
  { id: 'pizza', title: 'Пицца', icon: '🍕' },
  { id: 'sushi', title: 'Суши', icon: '🍣' },
  { id: 'desserts', title: 'Десерты', icon: '🍰' },
  { id: 'drinks', title: 'Напитки', icon: '🥤' },
]

export const SIZE_OPTIONS = [
  { id: 'small', label: 'Маленький', extra: 0 },
  { id: 'medium', label: 'Средний', extra: 200 },
  { id: 'large', label: 'Большой', extra: 400 },
]

export const ADDON_OPTIONS = [
  { id: 'cheese', label: 'Доп. сыр', extra: 100 },
  { id: 'sauce', label: 'Доп. соус', extra: 50 },
  { id: 'no-onion', label: 'Без лука', extra: 0 },
]

export const MIN_ORDER_SUM = 3000

export function pexelsImage(photoId, width = 600) {
  return `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&cs=tinysrgb&w=${width}`
}

export const menuItems = [
  {
    id: 'br-1',
    categoryId: 'burgers',
    name: 'Классик Бургер',
    description: 'Сочная говяжья котлета, свежий салат, томаты и фирменный соус.',
    price: 1890,
    image: pexelsImage(1633578),
    popular: true,
  },
  {
    id: 'br-2',
    categoryId: 'burgers',
    name: 'Чизбургер Делюкс',
    description: 'Сыр чеддер, карамелизированный лук, булочка бриошь.',
    price: 2190,
    image: "https://kfc-burgers.ru/wp-content/uploads/2018/11/CHizburger-De-Lyuks.png",
    popular: true,
  },
  {
    id: 'br-3',
    categoryId: 'burgers',
    name: 'BBQ Бургер',
    description: 'Копчёный бекон, BBQ-соус, хрустящий лук.',
    price: 2390,
    image: pexelsImage(1251198),
  },
  {
    id: 'pz-1',
    categoryId: 'pizza',
    name: 'Маргарита',
    description: 'Томатный соус, моцарелла, свежий базилик.',
    price: 2490,
    image: pexelsImage(825661),
    popular: true,
  },
  {
    id: 'pz-2',
    categoryId: 'pizza',
    name: 'Пепперони',
    description: 'Острая пепперони, моцарелла, орегано.',
    price: 2890,
    image: pexelsImage(2147491),
    popular: true,
  },
  {
    id: 'pz-3',
    categoryId: 'pizza',
    name: '4 Сыра',
    description: 'Моцарелла, горгонзола, пармезан, дор блю.',
    price: 3190,
    image: pexelsImage(708587),
  },
  {
    id: 'su-1',
    categoryId: 'sushi',
    name: 'Филадельфия',
    description: 'Лосось, сливочный сыр, огурец, 8 шт.',
    price: 3290,
    image: pexelsImage(2098085),
    popular: true,
  },
  {
    id: 'su-2',
    categoryId: 'sushi',
    name: 'Калифорния',
    description: 'Краб, авокадо, икра тобико, 8 шт.',
    price: 2790,
    image: pexelsImage(357756),
  },
  {
    id: 'su-3',
    categoryId: 'sushi',
    name: 'Сет BiteRush',
    description: '24 ролла: лосось, угорь, креветка, овощи.',
    price: 5990,
    image: "https://dve-palochky.kz/_next/image?url=https%3A%2F%2Fadmin.dve-palochky.kz%2Fstorage%2Fimages%2F01KRGQ8QKRJ9BDJDVQXYPFR332.jpg&w=1080&q=75",
    popular: true,
  },
  {
    id: 'ds-1',
    categoryId: 'desserts',
    name: 'Чизкейк Нью-Йорк',
    description: 'Классический сливочный чизкейк с ягодным соусом.',
    price: 1490,
    image: pexelsImage(1126359),
  },
  {
    id: 'ds-2',
    categoryId: 'desserts',
    name: 'Брауни с мороженым',
    description: 'Шоколадный брауни, ванильное мороженое, карамель.',
    price: 1290,
    image: "https://s3.coolclever.tech/upload/cool_admin/recipe/anons-65d5a04597f2f920708237.jpg",
    popular: true,
  },
  {
    id: 'dr-1',
    categoryId: 'drinks',
    name: 'Лимонад манго',
    description: 'Домашний лимонад, 0.5 л.',
    price: 690,
    image: pexelsImage(2789328),
  },
  {
    id: 'dr-2',
    categoryId: 'drinks',
    name: 'Кола 0.5 л',
    description: 'Освежающий газированный напиток.',
    price: 490,
    image: "https://cdn-kz19.foodpicasso.com/assets/b9/80/9f/c0/b9809fc0b154456a0c1611e37a9a585f---jpeg_1000x_103c0_convert.jpeg",
  },
]

export const popularCategories = [
  {
    id: 'burgers',
    title: 'Бургеры',
    icon: '🍔',
    image: pexelsImage(1633578, 800),
  },
  {
    id: 'pizza',
    title: 'Пицца',
    icon: '🍕',
    image: pexelsImage(1146760, 800),
  },
  {
    id: 'sushi',
    title: 'Суши',
    icon: '🍣',
    image: "https://sushibox.kz/api/uploads/26b3e7ac25cb44e4894da08d594d97d4.png",
  },
  {
    id: 'desserts',
    title: 'Десерты',
    icon: '🍰',
    image: pexelsImage(291528, 800),
  },
  {
    id: 'drinks',
    title: 'Напитки',
    icon: '🥤',
    image: "https://elitclub.kz/upload/images/80824_589786_16.jpg",
  },
]

export const bestSellers = menuItems.filter((item) => item.popular)

export function formatPrice(value) {
  return `${value.toLocaleString('ru-RU')} ₸`
}

export function calcItemPrice(basePrice, sizeId, addonIds) {
  const sizeExtra =
    SIZE_OPTIONS.find((s) => s.id === sizeId)?.extra ?? 0
  const addonsExtra = addonIds.reduce((sum, id) => {
    const addon = ADDON_OPTIONS.find((a) => a.id === id)
    return sum + (addon?.extra ?? 0)
  }, 0)
  return basePrice + sizeExtra + addonsExtra
}

export function buildCartLineKey(productId, sizeId, addonIds) {
  const sortedAddons = [...addonIds].sort().join(',')
  return `${productId}|${sizeId}|${sortedAddons}`
}
