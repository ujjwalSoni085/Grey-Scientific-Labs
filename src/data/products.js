let products = [
  {
    id: 1,
    name: 'Laptop',
    price: 999.99,
    category: 'Electronics',
    stock: 50,
    description: 'High-performance laptop for work and gaming'
  },
  {
    id: 2,
    name: 'Wireless Mouse',
    price: 29.99,
    category: 'Electronics',
    stock: 150,
    description: 'Ergonomic wireless mouse with long battery life'
  },
  {
    id: 3,
    name: 'Office Chair',
    price: 199.99,
    category: 'Furniture',
    stock: 30,
    description: 'Comfortable ergonomic office chair'
  },
  {
    id: 4,
    name: 'Coffee Maker',
    price: 79.99,
    category: 'Appliances',
    stock: 75,
    description: 'Automatic drip coffee maker'
  },
  {
    id: 5,
    name: 'Desk Lamp',
    price: 39.99,
    category: 'Furniture',
    stock: 100,
    description: 'LED desk lamp with adjustable brightness'
  }
];

let nextId = 6;

export const getProducts = () => products;

export const addProduct = (product) => {
  const newProduct = {
    ...product,
    id: nextId++,
    stock: product.stock || 0,
    description: product.description || ''
  };
  products.push(newProduct);
  return newProduct;
};

export const updateProduct = (id, product) => {
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    products[index] = { ...product, id };
    return products[index];
  }
  return null;
};

export const deleteProduct = (id) => {
  products = products.filter(p => p.id !== id);
};

export const getProductById = (id) => {
  return products.find(p => p.id === id);
};

