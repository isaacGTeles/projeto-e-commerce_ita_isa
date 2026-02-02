const products = [
  {
    id: 1,
    name: "Vestido Elegante Noite",
    description: "Vestido sofisticado perfeito para eventos especiais e ocasiões formais",
    price: 289.90,
    imageUrl: "megan.png"
  },
  {
    id: 2,
    name: "Blusa Branca Casual",
    description: "Blusa versátil e confortável para o dia a dia, em tecido leve e respirável",
    price: 129.90,
    imageUrl: "me.png"
  },
  {
    id: 3,
    name: "Calça Jeans Premium",
    description: "Jeans de alta qualidade com modelagem moderna e acabamento impecável",
    price: 199.90,
    imageUrl: "ii.webp"
  },
  {
    id: 4,
    name: "Blazer Profissional",
    description: "Blazer elegante ideal para ambiente corporativo e reuniões importantes",
    price: 349.90,
    imageUrl: "megan.png"
  },
  {
    id: 5,
    name: "Saia Midi Estampada",
    description: "Saia midi fluida com estampa exclusiva, combina com diversas ocasiões",
    price: 159.90,
    imageUrl: "me.png"
  },
  {
    id: 6,
    name: "Suéter Tricot Aconchegante",
    description: "Suéter em tricot macio, perfeito para os dias mais frios",
    price: 179.90,
    imageUrl: "ii.webp"
  },
  {
    id: 7,
    name: "Top Verão Tropical",
    description: "Top leve e colorido, ideal para dias quentes e looks descontraídos",
    price: 89.90,
    imageUrl: "megan.png"
  },
  {
    id: 8,
    name: "Calça Social Alfaiataria",
    description: "Calça de alfaiataria com corte reto, elegância e conforto garantidos",
    price: 219.90,
    imageUrl: "me.png"
  }
];

const productGrid = document.getElementById('product-grid');
const cartCount = document.getElementById('cart-count');

// Modal
const modal = document.getElementById('image-modal');
const modalImage = document.getElementById('modal-image');
const closeModal = document.getElementById('close-modal');

let cart = 0;

products.forEach(product => {
  const card = document.createElement('div');
  card.className = 'product-card';

  card.innerHTML = `
    <img src="${product.imageUrl}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <p class="price">R$ ${product.price.toFixed(2)}</p>
    <button>Add ao Carrinho</button>
  `;

  // Clique na imagem → abre modal
  const image = card.querySelector('img');
  image.addEventListener('click', () => {
    modal.style.display = 'flex';
    modalImage.src = product.imageUrl;
  });

  // Botão carrinho
  const button = card.querySelector('button');
  button.addEventListener('click', () => {
    cart++;
    cartCount.textContent = cart;
  });

  productGrid.appendChild(card);
});

// Fechar modal
closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});
