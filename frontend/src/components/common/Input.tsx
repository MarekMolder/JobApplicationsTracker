import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface BaseInputProps {
  label?: string;
  error?: string;
  required?: boolean;
  className?: string;
}

interface TextInputProps extends BaseInputProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  type?: 'text' | 'email' | 'url' | 'date' | 'datetime-local';
}

interface TextareaProps extends BaseInputProps, TextareaHTMLAttributes<HTMLTextAreaElement> {
  type: 'textarea';
}

interface SelectProps extends BaseInputProps {
  type: 'select';
  options: { value: string; label: string }[];
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  name?: string;
  id?: string;
  disabled?: boolean;
}

type InputProps = TextInputProps | TextareaProps | SelectProps;

/**
 * Input component with Japanese-inspired design
 * Supports text, textarea, and select inputs
 */
export const Input = (props: InputProps) => {
  const { label, error, required, className = '', ...rest } = props;
  
  const baseInputStyles = 'w-full px-4 py-2.5 border border-gray-200/60 rounded-xl bg-white/90 backdrop-blur-sm text-gray-900 placeholder:text-gray-400/70 focus:outline-none focus:ring-2 focus:ring-pink-300/50 focus:border-pink-300/70 transition-all duration-300 shadow-sm hover:shadow-md disabled:bg-gray-50/80 disabled:cursor-not-allowed disabled:opacity-60';
  const errorStyles = error ? 'border-rose-300/70 focus:border-rose-400/70 focus:ring-rose-300/50' : '';
  
  const inputClassName = `${baseInputStyles} ${errorStyles} ${className}`;

  const labelClassName = `block text-sm font-medium text-gray-700 mb-2 ${required ? "after:content-['*'] after:text-red-600 after:ml-1" : ''}`;
  
  const errorClassName = 'mt-1 text-sm text-red-600';
  
  if (props.type === 'textarea') {
    const { type, ...textareaProps } = props;
    return (
      <div>
        {label && <label htmlFor={props.id} className={labelClassName}>{label}</label>}
        <textarea
          {...textareaProps}
          className={inputClassName}
        />
        {error && <p className={errorClassName}>{error}</p>}
      </div>
    );
  }
  
  if (props.type === 'select') {
    const { type, options, ...selectProps } = props;
    return (
      <div>
        {label && <label htmlFor={props.id} className={labelClassName}>{label}</label>}
        <select
          {...selectProps}
          className={inputClassName}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <p className={errorClassName}>{error}</p>}
      </div>
    );
  }

  return (
    <div>
      {label && <label htmlFor={props.id} className={labelClassName}>{label}</label>}
      <input
        {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        className={inputClassName}
      />
      {error && <p className={errorClassName}>{error}</p>}
    </div>
  );
};
