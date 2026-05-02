import { Input } from '@/components/ui/input';
import React, { useState, useCallback, forwardRef } from 'react';


// Utility functions for number formatting
const formatNumber = (value: number | undefined): string => {
  if (value === undefined || value === null || isNaN(value)) return '';

  // Convert number to string and add thousand separators
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
};

const parseStringToNumber = (formattedValue: string): number | undefined => {
  // Remove all non-digits
  const digits = formattedValue.replace(/\D/g, '');

  if (!digits) return undefined;

  const num = parseInt(digits, 10);
  return isNaN(num) ? undefined : num;
};

export interface NumberInputProps extends Omit<React.ComponentProps<"input">, 'type' | 'onChange' | 'value'> {
  value?: number;
  onChange?: (value: number | undefined) => void;
}

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
  ({ className, value, onChange, ...props }, ref) => {
    // Internal state for display value
    const [displayValue, setDisplayValue] = useState(() => {
      return formatNumber(value);
    });

    // Hidden input ref for react-hook-form
    const hiddenInputRef = React.useRef<HTMLInputElement>(null);

    // Handle input change
    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      const inputValue = e.target.value;

      // Extract only digits from input
      const digitsOnly = inputValue.replace(/\D/g, '');

      // Convert to number (undefined if empty)
      const numericValue = digitsOnly ? parseInt(digitsOnly, 10) : undefined;

      // Format for display
      const formatted = formatNumber(numericValue);
      setDisplayValue(formatted);

      // Update hidden input for react-hook-form
      if (hiddenInputRef.current) {
        hiddenInputRef.current.value = numericValue?.toString() || '';

        // Trigger change event on hidden input
        const event = new Event('change', { bubbles: true });
        hiddenInputRef.current.dispatchEvent(event);
      }

      // Call onChange callback with numeric value
      if (onChange) {
        onChange(numericValue);
      }
    }, [onChange]);

    // Update display value when external value changes (for controlled components)
    React.useEffect(() => {
      setDisplayValue(formatNumber(value));

      // Update hidden input as well
      if (hiddenInputRef.current) {
        hiddenInputRef.current.value = value?.toString() || '';
      }
    }, [value]);

    return (
      <div className="relative">
        <Input
          type="text"
          inputMode="numeric"
          value={displayValue}
          onChange={handleChange}
          className={className}
          {...props}
        />
        {/* Hidden input for react-hook-form integration */}
        <input
          ref={hiddenInputRef}
          type="number"
          defaultValue={value}
          style={{ display: 'none' }}
          {...(ref && { ref })}
        />
      </div>
    );
  }
);

NumberInput.displayName = 'NumberInput';