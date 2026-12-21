type Props = { message?: string; onRetry?: () => void };

export default function ErrorState({ message = 'Что-то пошло не так', onRetry }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <h3 className="text-xl font-semibold text-gray-900 mb-2">Ошибка</h3>
      <p className="text-gray-600 mb-6">{message}</p>
      {onRetry && <button onClick={onRetry} className="btn-primary">Повторить</button>}
    </div>
  );
}