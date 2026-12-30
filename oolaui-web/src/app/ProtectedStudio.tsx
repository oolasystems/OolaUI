import ProtectedRoute from '../modules/identity/ProtectedRoute';
import StudioShell from './StudioShell';

export default function ProtectedStudio() {
  return (
    <ProtectedRoute>
      <StudioShell />
    </ProtectedRoute>
  );
}
