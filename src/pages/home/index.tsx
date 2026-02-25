import { NavLink } from 'react-router-dom';
import { Cards } from '../../components/cads';

export function Home() {
  return (
    <>
      <div>
        <h1 className="text-4xl text-center text-gray-800 font-bold mt-12 mb-4">
          Bem-vindo ao <span className="text-green-800">PetHeath Life</span>
        </h1>
        <p className="text-center text-gray-500">
          Gerencie seus pacientes, e consultas veterinárias de forma simples,
          rápida e organizada.
        </p>
      </div>
      <div className="flex justify-between px-64 py-16 gap-8">
        <NavLink to="/pacientes">
          <Cards
            titulo="Cadastrar Pet"
            descricao="Registro de novos pets e seus tutores no sistema."
            icone="./public/logo.png"
          />
        </NavLink>
        <NavLink to="/consultas">
          <Cards
            titulo="Agendar Consultas"
            descricao="Marque consultas veterinárias para seus pacientes."
            icone="./public/calendar.png"
          ></Cards>
        </NavLink>
        <NavLink to="/listagem">
          <Cards
            titulo="Ver Pacientes"
            descricao="Visualize todos os paciene cadastrados."
            icone="./public/clipboard.png"
          ></Cards>
        </NavLink>
      </div>
    </>
  );
}
