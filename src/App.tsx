import { Suspense } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes/Router';
import { ThemeProvider } from './components/base/theme-provider';

function App() {
  return (
    <Suspense fallback={'Loading...'}>
      <ThemeProvider defaultTheme='dark' storageKey='vite-ui-theme'>
        <RouterProvider router={router} />
      </ThemeProvider>
    </Suspense>
  );
}

export default App;
