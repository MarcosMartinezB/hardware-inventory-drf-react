import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { FormRegistrar } from './components/FormRegistrar'
import { ListarComputacion } from './components/ListarComputacion'
import { Menu } from './components/Menu'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Menu />} />
        <Route exact path="/formulario" element={<><Menu /><FormRegistrar /></>} />
        <Route exact path="/listado" element={<><Menu /><ListarComputacion /></>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App