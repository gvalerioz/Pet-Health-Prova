import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import * as z from "zod"

const regrasContato = z.object({
    nomeCompleto: z.string().min(1, "Campo obrigatório"),
    email: z.email("E-mail inválido"),
    telefone: z.string().regex(/^\d+$/, "Telefone deve conter apenas números").min(1, "Campo obrigatório"),
})

type TipoFormulario = z.infer<typeof regrasContato>

export function ConnectHub() {
    const [contatos, setContatos] = useState<TipoFormulario[]>([])

    const { handleSubmit, register, reset, formState: { errors } } = useForm<TipoFormulario>({
        resolver: zodResolver(regrasContato),
    })

    function enviaFormulario(valoresInput: TipoFormulario) {
        setContatos((prev) => [...prev, valoresInput])
        reset()
    }

    return (
        <div className="flex flex-col w-screen items-center justify-center p-6">
            <h1 className="text-3xl font-bold mb-6">ConnectHub</h1>
            <form onSubmit={handleSubmit(enviaFormulario)} className="space-y-4">

                <div>
                    <label htmlFor="nomeCompleto" className="flex flex-col gap-2 w-full h-25">Nome Completo
                        <input type="text" className="p-2 border" placeholder="João Silva" {...register("nomeCompleto")} />
                        {errors.nomeCompleto && (
                            <span className="text-red-500 text-sm">{errors.nomeCompleto.message}</span>
                        )}
                    </label>
                </div>

                <div>
                    <label htmlFor="email" className="flex flex-col gap-2 w-full h-25">E-mail
                        <input type="text" className="p-2 border" placeholder="exemplo@email.com" {...register("email")} />
                        {errors.email && (
                            <span className="text-red-500 text-sm">{errors.email.message}</span>
                        )}
                    </label>
                </div>

                <div>
                    <label htmlFor="telefone" className="flex flex-col gap-2 w-full h-25">Telefone
                        <input type="text" className="p-2 border" placeholder="(00) 0000-0000" {...register("telefone")} />
                        {errors.telefone && (
                            <span className="text-red-500 text-sm">{errors.telefone.message}</span>
                        )}
                    </label>
                </div>

                <div className="flex justify-end gap-8">
                    <button type="reset" className="bg-red-500 text-zinc-50 px-4 py-2 rounded-md w-[100px]">Limpar</button>
                    <button type="submit" className="bg-blue-600 text-zinc-50 px-4 py-2 rounded-md w-[100px]">Adicionar</button>
                </div>
            </form>

            <div className="mt-8">
                {contatos.map((contato, index) => (
                    <div key={index} className="flex flex-col justify-center text-left bg-gray-100 p-3 mb-2 rounded">
                        <p className="text-lg">Nome: {contato.nomeCompleto}</p>
                        <p className="text-lg">E-mail: {contato.email}</p>
                        <p className="text-lg">Telefone: {contato.telefone}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}