const list = document.getElementById('product-list');
const btn = document.getElementById('search-btn');
const input = document.getElementById('search-input');

const getProducts = async () =>
  await (await fetch('https://fakestoreapi.com/products')).json();

const render = (products) => {
  list.innerHTML = products.map(p => `
    <div class="product-card">
      <img src="${p.image}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p>$${p.price}</p>
    </div>
  `).join('');
};

btn.onclick = async () => {
  const key = input.value.toLowerCase();
  const products = await getProducts();
  render(products.filter(p => p.title.toLowerCase().includes(key)));
};

window.onload = async () => render(await getProducts());
