import { Toaster } from 'react-hot-toast';
import AppRouter from './router/index';

export default function App() {
  return (
    <>
      <AppRouter />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#22222c',
            color: '#f0f0f5',
            border: '1px solid #2e2e3a',
            fontFamily: 'Inter, system-ui, sans-serif',
          },
          success: { iconTheme: { primary: '#3ecf8e', secondary: '#22222c' } },
          error:   { iconTheme: { primary: '#e05252', secondary: '#22222c' } },
        }}
      />
    </>
  );
}
