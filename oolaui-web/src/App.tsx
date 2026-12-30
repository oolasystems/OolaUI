import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './modules/identity/contexts/AuthContext';
import AppRoutes from './app/router';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
