import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './modules/identity/contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeProvider';
import AppRoutes from './app/router';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
