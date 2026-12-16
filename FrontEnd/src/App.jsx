import { lazy, Suspense } from 'react';
import { Header } from './components/Header/Header.jsx'
import { Footer } from './components/Footer/Footer.jsx'
import PageMetadata from './components/SEO/PageMetadata.jsx';
import NotFound from './pages/NotFound.jsx';

import {
  createBrowserRouter,
  Outlet,
  RouterProvider
} from 'react-router-dom'

const LoginPage = lazy(() => import('./pages/LoginPage.jsx'));
const AdminLogin = lazy(() => import('./pages/AdminLogin.jsx'));
const AdminPage = lazy(() => import('./pages/AdminPage.jsx'));
const GeralPosts = lazy(() => import('./pages/GeralPosts.jsx'));
const QuemSomos = lazy(() => import('./pages/QuemSomos.jsx').then((module) => ({
  default: module.QuemSomos,
})));
const Solucoes = lazy(() => import('./pages/Solucoes.jsx'));
const Contato = lazy(() => import('./pages/Contato.jsx'));
const Blog = lazy(() => import('./pages/Blog.jsx'));
const Artigo = lazy(() => import('./pages/Artigo.jsx'));
const PaginaInicial = lazy(() => import('./pages/PaginaInicial.jsx'));
const CriarPost = lazy(() => import('./pages/CriarPost.jsx'));
const ModeracaoComentarios = lazy(() => import('./pages/ModeracaoComentarios.jsx'));
const RecuperarSenha = lazy(() => import('./pages/RecuperarSenha.jsx'));
const RedefinirSenha = lazy(() => import('./pages/RedefinirSenha.jsx'));
const AdminProtectedRoute = lazy(() => import('./components/Admin/AdminProtectedRoute.jsx'));
const PoliticaPrivacidade = lazy(() => import('./pages/PoliticaPrivacidade.jsx'));

function PublicLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

function NoIndexLayout() {
  return (
    <>
      <PageMetadata noindex />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <PaginaInicial /> },
      { path: 'quem-somos', element: <QuemSomos /> },
      { path: 'solucoes', element: <Solucoes /> },
      { path: 'blog', element: <Blog /> },
      { path: 'blog/:slug', element: <Artigo /> },
      { path: 'contato', element: <Contato /> },
      {path: 'politica-de-privacidade', element: <PoliticaPrivacidade /> },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    element: <NoIndexLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/admin-login', element: <AdminLogin /> },
      { path: '/esqueci-senha', element: <RecuperarSenha /> },
      { path: '/redefinir-senha', element: <RedefinirSenha /> },
      {
        element: <AdminProtectedRoute />,
        children: [
          { path: '/admin-page', element: <AdminPage /> },
        ],
      },
      { path: '/geral-posts', element: <GeralPosts /> },
      { path: '/geral-posts/:id/comentarios', element: <ModeracaoComentarios /> },
      { path: '/criar-post', element: <CriarPost /> },
      { path: '/editar-post/:id', element: <CriarPost /> },
    ],
  },
]);

function App() {
  return (
    <Suspense fallback={<p role="status">Carregando página...</p>}>
      <RouterProvider router={router} />
    </Suspense>
  );
}

export default App;