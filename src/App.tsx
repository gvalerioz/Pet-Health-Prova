import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';
import { Menu } from './components/navbar';
import { Pacientes } from './pages/pacientes';
import { Home } from './pages/home';
import { Consultas } from './pages/consultas';
import { Listagem } from './pages/listagem';

export function App() {
  return (
    <>
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="pacientes" element={<Pacientes />} />
          <Route path="consultas" element={<Consultas />} />
          <Route path="listagem" element={<Listagem />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
