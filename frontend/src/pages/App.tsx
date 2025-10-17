import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import '../styles/App.css'
import TodoList from '../components/TodoList.tsx'


const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TodoList/>
    </QueryClientProvider>
  )
}

export default App
