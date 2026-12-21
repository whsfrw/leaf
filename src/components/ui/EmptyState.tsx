import { ReactNode } from 'react';

type Props = { icon?: string; title: string; description?: string; action?: ReactNode };

export default function EmptyState({title, description, action }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      {description && <p className="text-gray-600 mb-6 max-w-md">{description}</p>}
      {action}
    </div>
  );
}