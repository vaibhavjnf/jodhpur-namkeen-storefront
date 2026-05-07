import { env } from './env';
import type { ShopifyProduct, ShopifyCollection, ShopifyCart } from './types';

const STORE_DOMAIN = env.SHOPIFY_STORE_DOMAIN;
const STOREFRONT_TOKEN = env.SHOPIFY_STOREFRONT_API_TOKEN;
const API_VERSION = '2026-07';

const endpoint = `${STORE_DOMAIN}/api/${API_VERSION}/graphql.json`;

async function shopifyFetch<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
    cache: 'no-store',
  });

  if (!res.ok) throw new Error(`Shopify API error: ${res.status}`);

  const json = await res.json();
  if (json.errors) throw new Error(json.errors.map((e: { message: string }) => e.message).join(', '));
  return json.data as T;
}

// --- Product Queries ---

export async function getProducts(first = 50) {
  const query = `{
    products(first: ${first}) {
      edges {
        node {
          id
          title
          handle
          descriptionHtml
          images(first: 1) { edges { node { url altText } } }
          priceRange { minVariantPrice { amount currencyCode } }
          compareAtPriceRange { minVariantPrice { amount } }
          variants(first: 10) {
            edges {
              node {
                id
                title
                price { amount currencyCode }
                availableForSale
                image { url altText }
              }
            }
          }
          tags
          productType
          vendor
        }
      }
    }
  }`;
  return shopifyFetch<{
    products: { edges: { node: ShopifyProduct }[] };
  }>(query);
}

export async function getProduct(handle: string) {
  const query = `query ($handle: String!) {
    productByHandle(handle: $handle) {
      id
      title
      handle
      descriptionHtml
      images(first: 10) { edges { node { url altText } } }
      priceRange { minVariantPrice { amount currencyCode } }
      compareAtPriceRange { minVariantPrice { amount } }
      variants(first: 20) {
        edges {
          node {
            id
            title
            price { amount currencyCode }
            availableForSale
            image { url altText }
            selectedOptions { name value }
          }
        }
      }
      tags
      productType
      vendor
    }
  }`;
  return shopifyFetch<{ productByHandle: ShopifyProduct }>(query, { handle });
}

// --- Collection Queries ---

export async function getCollections(first = 10) {
  const query = `{
    collections(first: ${first}) {
      edges {
        node {
          id
          title
          handle
          description
          image { url altText }
          productsCount
        }
      }
    }
  }`;
  return shopifyFetch<{
    collections: { edges: { node: ShopifyCollection }[] };
  }>(query);
}

export async function getCollection(handle: string) {
  const query = `query ($handle: String!) {
    collectionByHandle(handle: $handle) {
      id
      title
      handle
      description
      image { url altText }
      products(first: 50) {
        edges {
          node {
            id
            title
            handle
            descriptionHtml
            images(first: 1) { edges { node { url altText } } }
            priceRange { minVariantPrice { amount currencyCode } }
            compareAtPriceRange { minVariantPrice { amount } }
            variants(first: 5) {
              edges {
                node {
                  id
                  title
                  price { amount currencyCode }
                  availableForSale
                }
              }
            }
            tags
          }
        }
      }
    }
  }`;
  return shopifyFetch<{ collectionByHandle: ShopifyCollection & { products: { edges: { node: ShopifyProduct }[] } } }>(query, { handle });
}

// --- Cart Mutations ---

export async function createCart() {
  const mutation = `mutation {
    cartCreate {
      cart { id checkoutUrl }
      userErrors { field message }
    }
  }`;
  return shopifyFetch<{ cartCreate: { cart: { id: string; checkoutUrl: string }; userErrors: { field: string; message: string }[] } }>(mutation);
}

export async function addToCart(cartId: string, variantId: string, quantity = 1) {
  const mutation = `mutation ($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id
        checkoutUrl
        lines(first: 50) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price { amount }
                  product { title handle images(first: 1) { edges { node { url altText } } } }
                  image { url altText }
                }
              }
            }
          }
        }
        estimatedCost { totalAmount { amount currencyCode } }
      }
      userErrors { field message }
    }
  }`;
  return shopifyFetch<{ cartLinesAdd: { cart: ShopifyCart; userErrors: { field: string; message: string }[] } }>(mutation, {
    cartId,
    lines: [{ merchandiseId: variantId, quantity }],
  });
}

export async function updateCartLine(cartId: string, lineId: string, quantity: number) {
  const mutation = `mutation ($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        id
        checkoutUrl
        lines(first: 50) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price { amount }
                  product { title handle images(first: 1) { edges { node { url altText } } } }
                  image { url altText }
                }
              }
            }
          }
        }
        estimatedCost { totalAmount { amount currencyCode } }
      }
      userErrors { field message }
    }
  }`;
  return shopifyFetch<{ cartLinesUpdate: { cart: ShopifyCart; userErrors: { field: string; message: string }[] } }>(mutation, {
    cartId,
    lines: [{ id: lineId, quantity }],
  });
}

export async function removeCartLine(cartId: string, lineId: string) {
  const mutation = `mutation ($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        id
        checkoutUrl
        lines(first: 50) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price { amount }
                  product { title handle images(first: 1) { edges { node { url altText } } } }
                  image { url altText }
                }
              }
            }
          }
        }
        estimatedCost { totalAmount { amount currencyCode } }
      }
      userErrors { field message }
    }
  }`;
  return shopifyFetch<{ cartLinesRemove: { cart: ShopifyCart; userErrors: { field: string; message: string }[] } }>(mutation, {
    cartId,
    lineIds: [lineId],
  });
}
