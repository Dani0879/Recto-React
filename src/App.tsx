import React, { useState, useEffect } from 'react';
import FilterBar from './components/FilterBar';
import List from './components/List';
import SkeletonLoading from './components/SkeletonLoading';
import EmptyState from './components/EmptyState';

interface Product {
  id: number;
  image: string;
  price: number;
  rating: { rate: number; count: number };
  popularity: number;
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [availableOnly, setAvailableOnly] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        const productsWithPopularity = data.map((product: any) => ({
          ...product,
          popularity: product.rating.rate * product.rating.count,
        }));
        setProducts(productsWithPopularity);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleFilterChange = (available: boolean) => {
    setAvailableOnly(available);
  };

  const filteredProducts = availableOnly
    ? products.filter(product => product.rating.rate > 4)
    : products;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white p-4 text-center">
        <h1 className="text-2xl font-bold">Tienda de Productos</h1>
      </header>
      <FilterBar onFilterChange={handleFilterChange} />
      <main className="p-4">
        {loading ? (
          <SkeletonLoading />
        ) : filteredProducts.length > 0 ? (
          <List products={filteredProducts} />
        ) : (
          <EmptyState />
        )}
      </main>
    </div>
  );
}

export default App;