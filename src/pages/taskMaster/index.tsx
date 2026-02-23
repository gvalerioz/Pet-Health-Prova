import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import * as z from "zod"


const regrasTarefas = z.object({
    titulo: z.string().min(5, "Campo obrigatório").max(20, "Máximo de 20 caracteres"),
    categoria: z.enum(["Trabalho", "Pessoal", "Urgente"]),
    descricao: z.string().min(1, "Campo obrigatório").max(100, "Máximo de 100 caracteres"),
    ativo: z.boolean(),
    concluido: z.boolean()
})

type TipoFormulario = z.infer<typeof regrasTarefas>

export function TaskMaster() {
    const [tarefas, setTarefas] = useState<TipoFormulario[]>([])


    const configFormulario = {
        //TEM QUE PASSAR ESSE CACETE AQUI PQ DA ERRO SE EU COLOCAR UM DEFAULT NO Z.OBJECT
        resolver: zodResolver(regrasTarefas),
        defaultValues: {
            ativo: true,
            concluido: false,
        }
    }

    const { handleSubmit, register, reset, formState: { errors } } = useForm<TipoFormulario>(configFormulario)

    function enviaFormulario(valoresInput: TipoFormulario) {
        setTarefas((prev) => [...prev, valoresInput])
        reset()
        console.log("Tarefa adicionada:", valoresInput)

    }

    return (
        <div className="flex flex-col w-screen items-center justify-center p-6  ">
            <h1 className="text-3xl font-bold mb-6"> TaskMaster </h1>
            <form onSubmit={handleSubmit(enviaFormulario)} className="space-y-4">

                <div>
                    <label htmlFor="titulo" className="flex flex-col gap-2 w-full h-25">Título
                        <input type="text" className="p-2 border" placeholder="Limpar o Quarto" {...register("titulo")} /> {errors.titulo && (
                            <span className="text-red-500 text-sm">{errors.titulo.message}</span>
                        )}</label>

                </div>

                <div>
                    <label htmlFor="categoria" className="flex flex-col gap-2 w-full h-25"> Categoria
                        <select {...register("categoria")} className="w-full p-2 border ">
                            <option value="Trabalho">Trabalho</option>
                            <option value="Pessoal">Pessoal</option>
                            <option value="Urgente">Urgente</option>
                        </select>
                    </label>
                </div>
                <div>
                    <label htmlFor="descricao" className="flex flex-col gap-2 w-full h-25">Descrição
                        <input type="text" className="p-2 border " placeholder="Pegar todas as roupas" {...register("descricao")} /> {errors.descricao && (<span className="text-red-500 text-sm">
                            {errors.descricao.message}</span>)}
                    </label>
                </div>
                <div className="flex justify-end gap-8 ">
                    <button type="reset" className="bg-red-500 text-zinc-50 px-4 py-2 rounded-md w-[100px]" > Limpar </button>
                    <button type="submit" className="bg-blue-600 text-zinc-50 px-4 py-2 rounded-md w-[100px]" > Adicionar </button>
                </div>
            </form>


            <div className="mt-8">
                {tarefas.map((tarefa, index) => (
                    <div key={index} className="flex flex-col justify-center text-left bg-gray-100 p-3 mb-2 rounded">
                        <p className="text-lg">Título : {tarefa.titulo}</p>
                        <p className="text-lg">Descrição : {tarefa.descricao}</p>
                        <p className="text-lg">Categoria: {tarefa.categoria}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
