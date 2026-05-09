import React from 'react';

interface Props {
  label: string;
  value: number;
  onChange: (val: number) => void;
  min?: number;
}

export const InputGroup: React.FC<Props> = ({ label, value, onChange, min = 0 }) => (
  <div className="flex flex-col gap-2">
    <label className="text-sm font-medium text-gray-600">{label}</label>
    <input 
      type="number" 
      value={value} 
      onChange={(e) => onChange(Number(e.target.value))} 
      min={min}
      className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
    />
  </div>
);