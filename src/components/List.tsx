import React from 'react';
import Card from './Card';

interface Product {
  id: number;
  image: string;
  price: number;
  rating: { rate: number; count: number };
  popularity: number; // calcular como rate * count
}

interface ListProps {
  products: Product[];
}

const List: React.FC<ListProps> = ({ products }) => {
  return (
    <div className="flex flex-wrap justify-center">
      {products.map((product) => (
        <Card
          key={product.id}
          image={product.image}
          price={product.price}
          rating={product.rating.rate}
          votes={product.rating.count}
          popularity={product.popularity}
        />
      ))}
    </div>
  );
};

export default List;