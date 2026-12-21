import { InputHTMLAttributes } from 'react';

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export default function Input({ label, error, className = '', ...props }: Props) {
  return (
    <div className="mb-4">
      {label && <label className="label">{label}</label>}
      <input className={`input ${className} ${error ? 'border-red-500' : ''}`} {...props} />
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}