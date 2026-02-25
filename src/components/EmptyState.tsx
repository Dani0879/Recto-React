import React from 'react';

const EmptyState: React.FC = () => {
  return (
    <div className="text-center p-8">
      <h2 className="text-2xl font-bold mb-4">No hay productos disponibles</h2>
      <p className="text-gray-600">Intenta ajustar los filtros para ver más resultados.</p>
    </div>
  );
};

export default EmptyState;