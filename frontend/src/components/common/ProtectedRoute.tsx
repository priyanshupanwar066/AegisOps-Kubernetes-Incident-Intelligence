
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../../hooks/storeHooks';

interface Props {
  children: JSX.Element;
}

const ProtectedRoute = ({ children }: Props) => {
  const user = useAppSelector((state) => state.auth.user);
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

export default ProtectedRoute;
