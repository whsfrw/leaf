const labels: Record<string, string> = {
  new: 'Новый',
  cooking: 'Готовится',
  assigned: 'Назначен',
  in_progress: 'В работе',
  delivered: 'Доставлен',
  cancelled: 'Отменён',
};

export default function StatusBadge({ status }: { status: string }) {
  return <span className={`badge badge-${status}`}>{labels[status] || status}</span>;
}