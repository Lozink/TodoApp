import { QueryClientProvider } from '@tanstack/react-query';

import '../styles/App.css';
import TodoList from '../components/TodoList';
import { queryClient } from '../main';


function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TodoList/>
    </QueryClientProvider>
  )
}

export default App;
