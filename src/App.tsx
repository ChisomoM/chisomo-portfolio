import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './theme';
import { AppShell } from './components/layout';
import { HomePage } from './pages/HomePage';
import './App.css';

const router = createBrowserRouter([
  {
    element: <AppShell />,
    hydrateFallbackElement: <div className="min-h-screen bg-ink-950" />,
    children: [
      { path: '/', element: <HomePage /> },
      // Secondary pages load on demand to keep the first load small
      { path: '/projects/:id', lazy: () => import('./pages/ProjectPage').then((m) => ({ Component: m.ProjectPage })) },
      { path: '/contact', lazy: () => import('./pages/ContactPage').then((m) => ({ Component: m.ContactPage })) },
      { path: '*', lazy: () => import('./pages/NotFoundPage').then((m) => ({ Component: m.NotFoundPage })) },
    ],
  },
]);

function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
