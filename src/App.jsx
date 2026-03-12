
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Contato from './pages/Contato'
import Menu from './componentes/Menu'
import Empresa from './pages/Empresa'
import Produtos from './pages/Produtos'
import Footer from './componentes/Footer'







function App() {


  return (
    <>
      <BrowserRouter>
      <Menu/>
        <Routes>
          <Route path='/'element = {<Home />}/>
          <Route path='/produtos'element = {<Produtos />}/>
          <Route path='/empresa'element = {<Empresa />}/>
          <Route path='/contato'element = {<Contato />}/>

          </Routes>
          <Footer />
      </BrowserRouter>
      </>
  )
}

export default App
