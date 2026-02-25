import React from 'react';

interface FilterBarProps {
  onFilterChange: (available: boolean) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ onFilterChange }) => {
  const [available, setAvailable] = React.useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setAvailable(checked);
    onFilterChange(checked);
  };

  return (
    <div className="p-4 bg-gray-100">
      <label className="flex items-center">
        <input
          type="checkbox"
          checked={available}
          onChange={handleChange}
          className="mr-2"
        />
        Mostrar solo disponibles (rating {'>'} 4)
      </label>
    </div>
  );
};

export default FilterBar;