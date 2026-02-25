import React from 'react';

interface CardProps {
  image: string;
  price: number;
  rating: number;
  votes: number;
  popularity: number;
}

const Card: React.FC<CardProps> = ({ image, price, rating, votes, popularity }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 m-2 w-64">
      <img src={image} alt="Product" className="w-full h-48 object-cover rounded" />
      <h3 className="text-lg font-bold mt-2">${price}</h3>
      <p className="text-sm">Rating: {rating} ({votes} votes)</p>
      <p className="text-sm">Popularity: {popularity}</p>
    </div>
  );
};

export default Card;