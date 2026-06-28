/**
 * menuData.js
 * Central data store for all menu items and categories.
 * Organized for easy maintenance and scalability.
 */

export const menuCategories = [
  { id: 'all',      label: 'Semua Menu',   icon: '🍽️' },
  { id: 'seblak',   label: 'Seblak',       icon: '🌶️' },
  { id: 'minuman',  label: 'Minuman',      icon: '🥤' },
  { id: 'topping',  label: 'Topping',      icon: '✨' },
];

export const menuItems = [
  /* ─── SEBLAK ─────────────────────────────────────────── */
  {
    id: 1,
    category: 'seblak',
    name: 'Seblak Original',
    description: 'Seblak klasik dengan krupuk basah, ceker, telur, dan bumbu kencur yang khas. Level pedas bisa disesuaikan.',
    price: 15000,
    image: '/seblak-original.jpg',
    badges: ['popular'],
    spicyLevel: 2,
  },
  {
    id: 2,
    category: 'seblak',
    name: 'Seblak Ceker',
    description: 'Seblak dengan ceker ayam yang empuk dan bumbu meresap sempurna. Favorit pelanggan setia kami.',
    price: 18000,
    image: '/seblak-ceker.jpg',
    badges: ['popular', 'spicy'],
    spicyLevel: 3,
  },
  {
    id: 3,
    category: 'seblak',
    name: 'Seblak Mie',
    description: 'Perpaduan krupuk basah dan mie kenyal dalam kuah seblak pedas gurih yang menggugah selera.',
    price: 17000,
    image: '/seblak-mie.jpg',
    badges: [],
    spicyLevel: 2,
  },
  {
    id: 4,
    category: 'seblak',
    name: 'Seblak Seafood',
    description: 'Seblak premium dengan udang segar, cumi, dan bakso ikan dalam kuah merah pedas yang kaya rasa.',
    price: 25000,
    image: '/seblak-seafood.jpg',
    badges: ['new'],
    spicyLevel: 3,
  },
  {
    id: 5,
    category: 'seblak',
    name: 'Seblak Komplit',
    description: 'Seblak super lengkap: ceker, mie, sosis, tahu, telur, bakso, dan semua topping pilihan kami.',
    price: 30000,
    image: '/seblak-komplit.jpg',
    badges: ['popular', 'spicy'],
    spicyLevel: 4,
  },
  {
    id: 6,
    category: 'seblak',
    name: 'Seblak Kuah Double',
    description: 'Porsi double dengan kuah melimpah. Cocok untuk yang extra lapar atau dinikmati berdua.',
    price: 28000,
    image: '/seblak-kuah.jpg',
    badges: [],
    spicyLevel: 2,
  },

  /* ─── MINUMAN ─────────────────────────────────────────── */
  {
    id: 7,
    category: 'minuman',
    name: 'Es Teh Manis',
    description: 'Teh manis dingin segar, penyeimbang sempurna untuk pedasnya seblak kami.',
    price: 5000,
    image: '/minuman-es-teh.jpg',
    badges: ['popular'],
    spicyLevel: 0,
  },
  {
    id: 8,
    category: 'minuman',
    name: 'Es Jeruk Peras',
    description: 'Jeruk peras segar dituang di atas es batu, vitamin C alami yang menyegarkan.',
    price: 7000,
    image: '/minuman-es-teh.jpg',
    badges: [],
    spicyLevel: 0,
  },
  {
    id: 9,
    category: 'minuman',
    name: 'Air Mineral',
    description: 'Air mineral dingin untuk menemani makan seblak.',
    price: 3000,
    image: '/minuman-es-teh.jpg',
    badges: [],
    spicyLevel: 0,
  },

  /* ─── TOPPING ─────────────────────────────────────────── */
  {
    id: 10,
    category: 'topping',
    name: 'Tambah Ceker',
    description: 'Tambahan ceker ayam empuk sebagai pelengkap seblak favorit kamu.',
    price: 5000,
    image: '/seblak-ceker.jpg',
    badges: [],
    spicyLevel: 0,
  },
  {
    id: 11,
    category: 'topping',
    name: 'Tambah Telur',
    description: 'Telur ceplok atau orak-arik, pilih sesuai selera.',
    price: 3000,
    image: '/seblak-original.jpg',
    badges: [],
    spicyLevel: 0,
  },
  {
    id: 12,
    category: 'topping',
    name: 'Tambah Sosis',
    description: 'Sosis sapi/ayam yang dimasak bersama seblak, gurih dan lezat.',
    price: 4000,
    image: '/seblak-komplit.jpg',
    badges: [],
    spicyLevel: 0,
  },
];

/**
 * Spicy level labels for display
 */
export const spicyLabels = {
  0: null,
  1: '🌶️ Tidak Pedas',
  2: '🌶️🌶️ Sedang',
  3: '🌶️🌶️🌶️ Pedas',
  4: '🌶️🌶️🌶️🌶️ Extra Pedas',
};

/**
 * Format price to Indonesian Rupiah
 */
export function formatPrice(price) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
}
