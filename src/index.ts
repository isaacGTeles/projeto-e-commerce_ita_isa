interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Vestido Elegante Noite",
    description: "Vestido sofisticado perfeito para eventos especiais e ocasiões formais",
    price: 289.90,
    imageUrl: "https://images.unsplash.com/photo-1720005398225-4ea01c9d2b8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg"
  },
  {
    id: 2,
    name: "Blusa Branca Casual",
    description: "Blusa versátil e confortável para o dia a dia, em tecido leve e respirável",
    price: 129.90,
    imageUrl: "https://images.unsplash.com/photo-1746864946859-d3c6f425ff1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg"
  }
  // Adicione os outros produtos aqui
];

const productGrid = document.getElementById('product-grid') as HTMLElement;

products.forEach(product => {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <img src="${product.imageUrl}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <p class="price">R$ ${product.price.toFixed(2)}</p>
  `;
  productGrid.appendChild(card);
});

