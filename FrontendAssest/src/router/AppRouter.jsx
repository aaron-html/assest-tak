import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { LoginPage } from '../auth';
import { ClientesPage } from '../modules';
import { useAuthStore } from '../hooks';
import { SidebarApp } from '../layout';

export const AppRouter = () => {

  useEffect(() => {
    checkAuthToken();
  }, []);

  const { status, checkAuthToken } = useAuthStore();

  if ( status === 'checking' ) {
      return (
        <h3>Cargando</h3>
      )
  }

  return (
    <Routes>
        {
            (status === 'not-authenticated')
            ? (
              <>
                <Route path='/auth/*' element={ <LoginPage /> } />
                <Route path='/*' element={ <Navigate to="/auth/login" /> } />
              </>
            )
            : (
              <>
                <Route path='/dashboard' element={ <SidebarApp /> } >
                  <Route path='clientes' element={ <ClientesPage /> } />
                </Route>
                <Route path='/*' element={ <Navigate to="/dashboard/clientes" /> } />
              </>
            )
        }
    </Routes>
  )
}
