import './App.css'
import Main from './components/Main/Main'
import Header from './components/Header/Header'
import PopBrowse from './components/PopBrowse/PopBrowse'
import PopNewCard from './components/PopNewCard/PopNewCard'

function App() {
  return (
    <div className="wrapper">
      <PopBrowse />
      <PopNewCard />
      <Header />
      <Main />
    </div>
  )
}

export default App