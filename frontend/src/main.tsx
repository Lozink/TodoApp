import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient } from '@tanstack/react-query';

import './styles/index.css';
import App from './pages/App.tsx';

export const API_URL = "http://localhost:3001";

export interface Todo {
    id: string,
    text: string,
    completed: boolean,
};

export const queryClient = new QueryClient();

const root = createRoot(document.getElementById('root')!);
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
