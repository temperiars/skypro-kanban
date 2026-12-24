import './App.css'
import { SWrapper } from './App.styled'
import { GlobalStyle } from './styles/GlobalStyle'
import AppRoutes from './components/AppRoutes'

function App() {
  return (
    <>
      <GlobalStyle />
      <SWrapper>
        <AppRoutes />
      </SWrapper>
    </>
  )
}

export default App