import { useEffect, useState } from 'react';

interface TipoPaciente {
  id: string;
  titulo: string;
  categoria: string;
  raca: string;
  descricao: string;
  ativo: boolean;
  concluido: boolean;
}

export function Listagem() {
  const [pacientes, setPacientes] = useState<TipoPaciente[]>([]);

  useEffect(() => {
    const tarefasArmazenadas = localStorage.getItem('tarefas');
    if (tarefasArmazenadas === null) {
      return setPacientes([]);
    }
    setPacientes(JSON.parse(tarefasArmazenadas));
  }, []);

  return (
    <div className="flex flex-col w-screen items-center justify-center p-6">
      <div className="border border-gray-500/35 bg-white rounded-xl shadow-md p-8 w-full max-w-4xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Pacientes Cadastrados
        </h1>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="py-2 px-4 text-gray-700">Nome</th>
              <th className="py-2 px-4 text-gray-700">Espécie</th>
              <th className="py-2 px-4 text-gray-700">Tutor</th>
              <th className="py-2 px-4 text-gray-700">Ações</th>
            </tr>
          </thead>
          <tbody>
            {pacientes.map((paciente) => (
              <tr
                key={paciente.id}
                className="bg-gray-100 mb-2 rounded"
              >
                <td className="py-2 px-4 text-lg">{paciente.titulo}</td>
                <td className="py-2 px-4 text-lg">{paciente.categoria}</td>
                <td className="py-2 px-4 text-lg">{paciente.descricao}</td>
                <td className="py-2 px-4">
                  <button className="bg-blue-600 text-zinc-50 px-3 py-1 rounded-md">
                    Detalhes
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {pacientes.length === 0 && (
          <p className="text-center text-gray-500 mt-4">
            Nenhum paciente cadastrado.
          </p>
        )}
      </div>
    </div>
  );
}
