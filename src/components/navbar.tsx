import { NavLink, useLocation } from 'react-router-dom';

export interface INavbar {
  rotaSelecionada: string;
}

export function Menu() {
  const { pathname } = useLocation();
  const rotaSelecionada = pathname;
  console.log('pathname', rotaSelecionada);

  return (
    <>
      <nav className="flex items-center bg-gray-50 w-screen h-full px-16 py-2 shadow-sm shadow-gray-400">
        <div className="flex items-center justify-between w-screen text-xl text-green-800">
          <li className="list-none">
            <NavLink to="/">
              <div className="flex justify-around items-center gap-2">
                <img
                  className="w-[30px] h-[30px]"
                  src="./public/logo.png"
                  alt="Pata de cachorro verde"
                />
                <h1 className="font-bold"> PetHeath Life </h1>
              </div>
            </NavLink>
          </li>
          <ul className="flex flex-row gap-6 text-xl">
            <li className="text-weight-800 text-gray-700 hover:bg-green-800/30 rounded-sm px-3 py-3 hover:text-green-800 hover:text-bold">
              <NavLink to="/">Home</NavLink>
            </li>
            <li className="text-bold text-gray-700 hover:bg-green-800/30 rounded-sm px-3 py-3 hover:text-green-800 hover:text-bold">
              <NavLink to="/pacientes">Pacientes</NavLink>
            </li>
            <li className="text-bold text-gray-700 hover:bg-green-800/30 rounded-sm px-3 py-3 hover:text-green-800 hover:text-bold">
              <NavLink to="/consultas">Consultas</NavLink>
            </li>
            <li className="text-bold text-gray-700 hover:bg-green-800/30 rounded-sm px-3 py-3 hover:text-green-800 hover:text-bold">
              <NavLink to="/listagem">Listagem</NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}
