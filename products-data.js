/* ============================================
   ClickCam — Product Data (Real Camera Images)
   ============================================ */

const PRODUCTS = [
  {
    id: 'sony-a7iv',
    name: 'Sony Alpha a7 IV',
    brand: 'Sony',
    type: 'Mirrorless',
    price: 209990,
    rating: 4.8,
    reviews: 1240,
    description: 'The ultimate hybrid full-frame camera, offering 33MP resolution, 4K 60fps video, and industry-leading Real-time Eye AF for both humans and animals.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=600&fit=crop',
    badge: 'Featured',
    tags: ['portrait', 'video', 'image-quality', 'autofocus'],
    specs: {
      'Sensor': '33MP Full-Frame Exmor R',
      'Video': '4K 60fps (10-bit 4:2:2)',
      'Autofocus': 'Real-time Eye AF (Human/Animal/Bird)',
      'Stabilization': '5.5-stop In-Body (IBIS)',
      'Weight': '658g (with battery)'
    }
  },
  {
    id: 'canon-r5',
    name: 'Canon EOS R5',
    brand: 'Canon',
    type: 'Mirrorless',
    price: 329990,
    rating: 4.9,
    reviews: 890,
    description: 'A professional powerhouse featuring a 45MP full-frame sensor, groundbreaking 8K RAW video recording, and up to 8 stops of image stabilization.',
    image: 'https://images.unsplash.com/photo-1516724562728-afc824a36e84?w=600&h=600&fit=crop',
    badge: 'Top Rated',
    tags: ['cinema', 'wildlife', 'image-quality', 'autofocus'],
    specs: {
      'Sensor': '45MP Full-Frame CMOS',
      'Video': '8K 30fps / 4K 120fps',
      'Autofocus': 'Dual Pixel CMOS AF II',
      'Stabilization': '8-stop In-Body (IBIS)',
      'Weight': '738g (with battery)'
    }
  },
  {
    id: 'gopro-hero12',
    name: 'GoPro HERO12 Black',
    brand: 'GoPro',
    type: 'Action',
    price: 39999,
    rating: 4.7,
    reviews: 3200,
    description: 'The ultimate action camera for adventurers. Unbelievable image quality, hyper-smooth stabilization, and rugged waterproof durability.',
    image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&h=600&fit=crop',
    badge: 'Best Seller',
    tags: ['sports', 'travel', 'durability', 'portability', 'video'],
    specs: {
      'Sensor': '27MP 1/1.9" CMOS',
      'Video': '5.3K 60fps / 4K 120fps',
      'Waterproof': '33ft (10m) without housing',
      'Stabilization': 'HyperSmooth 6.0',
      'Weight': '154g'
    }
  },
  {
    id: 'dji-pocket3',
    name: 'DJI Osmo Pocket 3',
    brand: 'DJI',
    type: 'Vlogging',
    price: 49999,
    rating: 4.8,
    reviews: 1500,
    description: 'A compact vlogging powerhouse with a 1-inch CMOS sensor and a 3-axis mechanical gimbal for incredibly smooth, cinematic footage on the go.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&h=600&fit=crop',
    badge: 'New',
    tags: ['vlogging', 'travel', 'portability', 'low-light', 'video'],
    specs: {
      'Sensor': '1-inch CMOS',
      'Video': '4K 120fps',
      'Gimbal': '3-axis mechanical',
      'Screen': '2.0" Rotating OLED',
      'Weight': '179g'
    }
  },
  {
    id: 'fuji-xt5',
    name: 'Fujifilm X-T5',
    brand: 'Fujifilm',
    type: 'Mirrorless',
    price: 149990,
    rating: 4.7,
    reviews: 650,
    description: 'Classic dial-based design meets modern technology. Features a 40MP X-Trans CMOS 5 HR sensor and 7 stops of in-body stabilization.',
    image: 'https://images.unsplash.com/photo-1519638399535-1b036603ac77?w=600&h=600&fit=crop',
    badge: 'Featured',
    tags: ['portrait', 'travel', 'image-quality', 'portability'],
    specs: {
      'Sensor': '40MP APS-C X-Trans CMOS 5 HR',
      'Video': '6.2K 30fps / 4K 60fps',
      'Stabilization': '7.0-stop In-Body (IBIS)',
      'Viewfinder': '3.69M-dot OLED EVF',
      'Weight': '557g (with battery)'
    }
  },
  {
    id: 'panasonic-s5ii',
    name: 'Panasonic LUMIX S5 II',
    brand: 'Panasonic',
    type: 'Mirrorless',
    price: 169990,
    rating: 4.6,
    reviews: 420,
    description: 'The hybrid shooter\'s dream. Finally adds phase-detect autofocus to Panasonic\'s renowned color science and video capabilities.',
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=600&fit=crop',
    badge: null,
    tags: ['cinema', 'vlogging', 'video', 'low-light', 'image-quality'],
    specs: {
      'Sensor': '24.2MP Full-Frame CMOS',
      'Video': '6K 30fps / 4K 60fps',
      'Autofocus': 'Phase Hybrid AF',
      'Stabilization': '6.5-stop Dual I.S. 2',
      'Weight': '740g (with battery)'
    }
  },
  {
    id: 'nikon-z8',
    name: 'Nikon Z8',
    brand: 'Nikon',
    type: 'Mirrorless',
    price: 339990,
    rating: 4.9,
    reviews: 310,
    description: 'Flagship Z9 performance in a compact body. Features a stacked 45.7MP sensor, 8K video, and blazing fast 120fps burst shooting.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF-LbRo_7CqqEAs1U2hNpleCY2ITF6rRdlK6RZjg0ssA&s=10',
    badge: 'Top Rated',
    tags: ['wildlife', 'sports', 'image-quality', 'autofocus', 'durability'],
    specs: {
      'Sensor': '45.7MP Stacked Full-Frame',
      'Video': '8K 60fps / 4K 120fps',
      'Burst Rate': '120fps JPEG / 20fps RAW',
      'Autofocus': '3D Tracking with Deep Learning',
      'Weight': '910g (with battery)'
    }
  },
  {
    id: 'sony-zve10',
    name: 'Sony ZV-E10',
    brand: 'Sony',
    type: 'Mirrorless',
    price: 59990,
    rating: 4.5,
    reviews: 2100,
    description: 'An interchangeable lens camera designed specifically for content creators, featuring a Product Showcase Setting and Directional 3-Capsule Mic.',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&h=600&fit=crop',
    badge: 'Best Seller',
    tags: ['vlogging', 'portability', 'video', 'autofocus'],
    specs: {
      'Sensor': '24.2MP APS-C',
      'Video': '4K 30fps / 1080p 120fps',
      'Audio': 'Directional 3-Capsule Mic',
      'Features': 'Product Showcase Setting',
      'Weight': '343g (with battery)'
    }
  },
  {
    id: 'om-system-om1',
    name: 'OM System OM-1',
    brand: 'OM System',
    type: 'Mirrorless',
    price: 189990,
    rating: 4.7,
    reviews: 280,
    description: 'A rugged, weather-sealed Micro Four Thirds camera built for the extremes, featuring computational photography and incredible burst speeds.',
    image: 'https://images.unsplash.com/photo-1500634245200-e5245c7574ef?w=600&h=600&fit=crop',
    badge: null,
    tags: ['wildlife', 'sports', 'durability', 'portability', 'autofocus'],
    specs: {
      'Sensor': '20MP Stacked Live MOS',
      'Video': '4K 60fps',
      'Weather Sealing': 'IP53 Rated (Freezeproof to 14°F)',
      'Burst Rate': '120fps with AF/AE tracking',
      'Weight': '599g (with battery)'
    }
  },
  {
    id: 'blackmagic-6k',
    name: 'Blackmagic Pocket Cinema 6K',
    brand: 'Blackmagic',
    type: 'Cinema',
    price: 169990,
    rating: 4.6,
    reviews: 540,
    description: 'A dedicated digital film camera with a large Super 35 sensor, EF lens mount, and incredible dynamic range for true cinematic production.',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=600&fit=crop',
    badge: 'Featured',
    tags: ['cinema', 'image-quality', 'video', 'low-light'],
    specs: {
      'Sensor': 'Super 35 6K CMOS',
      'Video': '6K 50fps / 6144 x 3456',
      'Dynamic Range': '13 Stops',
      'Mount': 'Active Canon EF',
      'Weight': '898g (body only)'
    }
  }
];

window.PRODUCTS = PRODUCTS;