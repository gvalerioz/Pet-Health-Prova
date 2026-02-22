import { NavLink, useLocation } from "react-router-dom";

export interface INavbar {
    rotaSelecionada:string
}


export function Menu ()
{
    const {pathname} = useLocation()
    const rotaSelecionada = pathname
    console.log("pathname", rotaSelecionada)

    return(<>
        <nav className="flex items-center bg-gray-900 w-screen h-full px-16 py-2 text-zinc-50"> 
            <div className="flex items-center justify-between w-screen text-xl">
                 <li className="list-none"><NavLink to= "/"><img className= "w-[50px] h-[50px]" src="/Utilikit.png" alt="Chave de fenda com o cabo amarelo cruzado com uma chave de boca" /><h1> UtiliKit </h1></NavLink></li>
            <ul className="flex flex-row gap-6 text-xl">
                <li className="hover:bg-amber-500 rounded-sm px-3 py-3"><NavLink to="/" >Home</NavLink></li>
                <li className="hover:bg-amber-500 rounded-sm px-3 py-3"><NavLink to="/taskMaster" >Task Master</NavLink></li>
                <li className="hover:bg-amber-500 rounded-sm px-3 py-3"><NavLink to="/connectHub">Connect Hub</NavLink></li>
                <li className="hover:bg-amber-500 rounded-sm px-3 py-3"><NavLink to="/moneyFlow">Money Flow</NavLink></li>
            </ul>
            </div>
        </nav>
    </>
    )
}