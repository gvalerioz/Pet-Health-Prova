
interface CardPropriedades {
    titulo: string;
    descricao: string;
}


export function Cards({ titulo, descricao }: CardPropriedades) {

    return (
        <>
            <div className="flex flex-col items-center justify-center bg-gray-700 w-80 h-80 rounded-xl gap-4 p-6">
                <div className="text-zinc-50 text-4xl text-center mb-2">
                    <p> {titulo} </p>
                </div>
                <div className="items-center px-4 text-xl text-zinc-50 text-center">
                    <p>{descricao}</p>
                </div>
            </div>
        </>
    )
}