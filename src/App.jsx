import './App.css'
import { SWrapper } from './App.styled'
import { GlobalStyle } from './styles/GlobalStyle'
import { AuthProvider } from './context/AuthProvider'
import { TaskProvider } from './context/TaskProvider'
import AppRoutes from './components/AppRoutes'

function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <GlobalStyle />
        <SWrapper>
          <AppRoutes />
        </SWrapper>
      </TaskProvider>
    </AuthProvider>
  )
}

export default App