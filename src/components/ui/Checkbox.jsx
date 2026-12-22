import React from 'react';
import { Check } from 'lucide-react';

/**
 * Componente Checkbox personalizado
 */
export const Checkbox = ({
    label,
    checked,
    onChange,
    disabled = false,
    error = '',
    className = '',
    ...props
}) => {
    return (
        <div className={`flex items-start ${className}`}>
            <div className="flex items-center h-5">
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => onChange(e.target.checked)}
                    disabled={disabled}
                    className="sr-only"
                    {...props}
                />
                <div
                    className={`
            w-5 h-5 rounded border-2 flex items-center justify-center cursor-pointer
            transition-all duration-200
            ${checked ? 'bg-red-600 border-red-600' : 'bg-white border-gray-300'}
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-red-500'}
            ${error ? 'border-red-500' : ''}
          `}
                    onClick={() => !disabled && onChange(!checked)}
                >
                    {checked && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                </div>
            </div>

            {label && (
                <div className="ml-3">
                    <label
                        className={`
              text-sm font-medium cursor-pointer
              ${disabled ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700'}
            `}
                        onClick={() => !disabled && onChange(!checked)}
                    >
                        {label}
                    </label>
                    {error && (
                        <p className="mt-1 text-xs text-red-500">{error}</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default Checkbox;
