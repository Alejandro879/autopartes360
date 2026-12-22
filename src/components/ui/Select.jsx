import React from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Componente Select personalizado
 */
export const Select = ({
    label,
    value,
    onChange,
    options = [],
    placeholder = 'Seleccionar...',
    disabled = false,
    error = '',
    required = false,
    className = '',
    ...props
}) => {
    return (
        <div className={`w-full ${className}`}>
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            <div className="relative">
                <select
                    value={value || ''}
                    onChange={(e) => onChange(e.target.value)}
                    disabled={disabled}
                    className={`
            w-full px-4 py-2.5 pr-10 text-base border rounded-lg
            appearance-none cursor-pointer
            focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent
            disabled:bg-gray-100 disabled:cursor-not-allowed
            ${error ? 'border-red-500' : 'border-gray-300'}
            ${disabled ? 'text-gray-500' : value ? 'text-gray-900' : 'text-gray-500'}
          `}
                    {...props}
                >
                    <option value="">
                        {placeholder}
                    </option>
                    {options.map((option, index) => (
                        <option
                            key={option.value || index}
                            value={option.value}
                        >
                            {option.label}
                        </option>
                    ))}
                </select>

                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <ChevronDown className="h-5 w-5 text-gray-400" />
                </div>
            </div>

            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
};

export default Select;
