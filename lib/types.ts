export interface ShopifyImage {
  url: string;
  altText: string | null;
}

export interface ShopifyVariant {
  id: string;
  title: string;
  price: { amount: string; currencyCode: string };
  availableForSale: boolean;
  image: ShopifyImage | null;
  selectedOptions?: { name: string; value: string }[];
}

export interface ShopifyProduct {
  id: string;
  title: string;
  handle: string;
  descriptionHtml: string | null;
  images: { edges: { node: ShopifyImage }[] };
  priceRange: { minVariantPrice: { amount: string; currencyCode: string } };
  compareAtPriceRange: { minVariantPrice: { amount: string } };
  variants: { edges: { node: ShopifyVariant }[] };
  tags: string[];
  productType: string;
  vendor: string;
}

export interface ShopifyCollection {
  id: string;
  title: string;
  handle: string;
  description: string | null;
  image: ShopifyImage | null;
  productsCount?: number;
}

export interface CartLine {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    price: { amount: string };
    product: {
      title: string;
      handle: string;
      images: { edges: { node: ShopifyImage }[] };
    };
    image: ShopifyImage | null;
  };
}

export interface ShopifyCart {
  id: string;
  checkoutUrl: string;
  lines: { edges: { node: CartLine }[] };
  estimatedCost: { totalAmount: { amount: string; currencyCode: string } };
}

export interface LocalCartItem {
  variantId: string;
  productTitle: string;
  productHandle: string;
  variantTitle: string;
  price: number;
  quantity: number;
  image: string | null;
}

export interface LocalCart {
  items: LocalCartItem[];
  subtotal: number;
  itemCount: number;
}

// Product image mapping from local uploads
export const PRODUCT_IMAGES: Record<string, string> = {
  'pyaaz-kachori': '/images/products/pyaaz-kachori.jpg',
  'dal-kachori': '/images/products/dal-kachori.jpg',
  'dahi-kachori': '/images/products/dahi-kachori.jpg',
  'jodhpur-kachori': '/images/products/jodhpur-kachori.jpg',
  'jodhpuri-samosa': '/images/products/samosa.jpg',
  'samosa': '/images/products/samosa.jpg',
  'jodhpur-mirchi-vada': '/images/products/mirchi-vada.jpg',
  'mirchi-vada': '/images/products/mirchi-vada.jpg',
  'aloo-vada': '/images/products/aloo-vada.jpg',
  'kesar-jalebi': '/images/products/jalebi.jpg',
  'jalebi': '/images/products/jalebi.jpg',
  'coin-jalebi': '/images/products/coin-jalebi.jpg',
  'dahi-jalebi': '/images/products/dahi-jalebi.jpg',
  'jaleba': '/images/products/jaleba.jpg',
  'kesar-imarti': '/images/products/imarti.jpg',
  'imarti': '/images/products/imarti.jpg',
  'classic-khaman': '/images/products/khaman.jpg',
  'khaman': '/images/products/khaman.jpg',
  'mini-khaman': '/images/products/mini-khaman.jpg',
  'dahi-khaman': '/images/products/dahi-khaman.jpg',
  'sev-khaman': '/images/products/sev-khaman.jpg',
  'kesariya-lassi': '/images/products/lassi.jpg',
  'lassi': '/images/products/lassi.jpg',
  'aloo-sandwich': '/images/products/sandwich.jpg',
  'masala-sandwich': '/images/products/sandwich.jpg',
  'sandwich': '/images/products/sandwich.jpg',
  'jodhpur-masala-sandwich': '/images/products/sandwich.jpg',
  'jodhpur-sandwich': '/images/products/sandwich.jpg',
  'pav-bread': '/images/products/pav-bread.jpg',
  'samosa-pav': '/images/products/samosa-pav.jpg',
  'student-meal': '/images/products/student-meal.jpg',
  'duo-share-combo': '/images/products/duo-combo.jpg',
  'hungry-pack': '/images/products/hungry-pack.jpg',
  'khatti-chutney': '/images/products/khatti-chutney.jpg',
  'meethi-chutney': '/images/products/meethi-chutney.jpg',
};

export function getProductImage(handle: string): string | null {
  const normalized = handle.toLowerCase().replace(/[^a-z0-9-]/g, '');
  for (const [key, value] of Object.entries(PRODUCT_IMAGES)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return value;
    }
  }
  return null;
}
