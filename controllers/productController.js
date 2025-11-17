// In-memory data store (replace with database in production)
let products = [
  { id: 1, name: 'Laptop', price: 999.99, description: 'High-performance laptop', category: 'Electronics' },
  { id: 2, name: 'Mouse', price: 29.99, description: 'Wireless mouse', category: 'Accessories' },
  { id: 3, name: 'Keyboard', price: 79.99, description: 'Mechanical keyboard', category: 'Accessories' },
];

let nextId = 4;

exports.getAllProducts = (req, res) => {
  const { category, minPrice, maxPrice } = req.query;
  let filteredProducts = [...products];
  
  if (category) {
    filteredProducts = filteredProducts.filter(p => 
      p.category.toLowerCase() === category.toLowerCase()
    );
  }
  
  if (minPrice) {
    filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPrice));
  }
  
  if (maxPrice) {
    filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPrice));
  }
  
  res.json({
    success: true,
    count: filteredProducts.length,
    data: filteredProducts
  });
};

exports.getProductById = (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  res.json({
    success: true,
    data: product
  });
};

exports.createProduct = (req, res) => {
  const { name, price, description, category } = req.body;
  
  const newProduct = {
    id: nextId++,
    name,
    price: parseFloat(price),
    description: description || '',
    category: category || 'Uncategorized'
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    success: true,
    message: 'Product created successfully',
    data: newProduct
  });
};

exports.updateProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  const { name, price, description, category } = req.body;
  products[productIndex] = {
    ...products[productIndex],
    ...(name && { name }),
    ...(price !== undefined && { price: parseFloat(price) }),
    ...(description !== undefined && { description }),
    ...(category !== undefined && { category })
  };
  
  res.json({
    success: true,
    message: 'Product updated successfully',
    data: products[productIndex]
  });
};

exports.deleteProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  products.splice(productIndex, 1);
  
  res.json({
    success: true,
    message: 'Product deleted successfully'
  });
};

