interface CardPropriedades {
  titulo: string;
  descricao: string;
  icone?: string;
}

export function Cards({ titulo, descricao, icone }: CardPropriedades) {
  return (
    <>
      <div className="border border-gray-500/35 flex flex-col items-center justify-center bg-white hover:shadow-2xl hover:shadow-gray-400 w-full md:w-80 h-auto md:h-80 rounded-xl gap-4 p-6">
        <div className="text-gray-800 text-2xl text-bold text-center mb-2">
          <img
            src={icone ?? './public/logo.png'}
            alt={titulo}
            className="w-12 h-12 mx-auto mb-2"
          />
          <p> {titulo} </p>
        </div>
        <div className="items-center px-4 text-xl text-gray-500 text-center">
          <p>{descricao}</p>
        </div>
      </div>
    </>
  );
}
