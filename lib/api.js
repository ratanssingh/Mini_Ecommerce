// lib/api.js
export const JSON_SERVER = process.env.NEXT_PUBLIC_JSON_SERVER || 'http://localhost:3001';

export async function fetchProducts({ revalidate } = {}) {
  const url = `${JSON_SERVER}/products`;
  return fetch(url, { cache: revalidate ? 'default' : 'no-store', next: revalidate ? { revalidate } : undefined })
    .then(r => r.json());
}

export async function fetchCart({ noStore = true } = {}) {
  const url = `${JSON_SERVER}/cart`;
  return fetch(url, { cache: noStore ? 'no-store' : 'default' }).then(r => r.json());
}

export async function addToCartApi(item) {
  // item: { productId, quantity, price, name }
  const url = `${JSON_SERVER}/cart`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  });
  return res.json();
}

export async function removeCartItemApi(id) {
  const url = `${JSON_SERVER}/cart/${id}`;
  const res = await fetch(url, { method: 'DELETE' });
  return res;
}
