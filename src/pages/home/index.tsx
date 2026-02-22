import { NavLink } from "react-router-dom"
import { Cards } from "../../components/cads"

export function Home (){
    return(
        <>
        <div className="flex justify-between px-64 py-64">
        <NavLink to="/taskMaster" ><Cards titulo="Task Master" descricao= "Adição, listagem e remoção de tarefas"></Cards></NavLink>
        <NavLink to="/connectHub"><Cards titulo="Connect Hub" descricao="Cadastro de novos contatos"></Cards></NavLink>
        <NavLink to="/moneyFlow"><Cards titulo="Money Flow" descricao="Registro de entradas e saídas"></Cards></NavLink>
        </div>
        </>
        
    )
}