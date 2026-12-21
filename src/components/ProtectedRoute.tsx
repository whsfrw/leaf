import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import type { Role } from '../types';

type Props = { children: React.ReactNode; roles?: Role[] };

export default function ProtectedRoute({ children, roles }: Props) {
  const { token, user } = useAuthStore();
  if (!token) return <Navigate to="/login" replace />;
  if (roles && user && !roles.includes(user.role)) return <Navigate to="/forbidden" replace />;
  return <>{children}</>;
}