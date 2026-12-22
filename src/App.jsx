import './App.css'
import Main from './components/Main/Main'
import Header from './components/Header/Header'
import PopBrowse from './components/PopBrowse/PopBrowse'
import PopNewCard from './components/PopNewCard/PopNewCard'
import { SWrapper } from './App.styled'
import { GlobalStyle } from './styles/GlobalStyle'

function App() {
  return (
    <>
      <GlobalStyle />
      <SWrapper>
        <PopBrowse />
        <PopNewCard />
        <Header />
        <Main />
      </SWrapper>
    </>
  )
}

export default App