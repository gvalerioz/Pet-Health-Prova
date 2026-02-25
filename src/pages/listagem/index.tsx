import { useEffect, useState } from 'react';

interface TipoPaciente {
  id: string;
  titulo: string;
  categoria: string;
  raca: string;
  descricao: string;
}

interface TipoConsulta {
  id: string;
  petId: string;
  data: string;
  horario: string;
  motivo: string;
}

export function Listagem() {
  const [pacientes, setPacientes] = useState<TipoPaciente[]>([]);
  const [consultas, setConsultas] = useState<TipoConsulta[]>([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [pacienteSelecionado, setPacienteSelecionado] = useState<TipoPaciente | null>(null);

  useEffect(() => {
    const tarefasArmazenadas = localStorage.getItem('tarefas');
    if (tarefasArmazenadas !== null) {
      setPacientes(JSON.parse(tarefasArmazenadas));
    }
    const consultasArmazenadas = localStorage.getItem('consultas');
    if (consultasArmazenadas !== null) {
      setConsultas(JSON.parse(consultasArmazenadas));
    }
  }, []);

  const consultasDoPaciente = consultas.filter(
    (c) => c.petId === pacienteSelecionado?.id,
  );

  return (
    <div className="flex flex-col w-screen items-center justify-center p-4 md:p-6">
      <div className="border border-gray-500/35 bg-white rounded-xl shadow-md p-4 md:p-8 w-full max-w-4xl">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center text-gray-800">
          Pacientes Cadastrados
        </h1>
        <div className="overflow-x-auto">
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
              <tr key={paciente.id} className="bg-gray-100 mb-2 rounded">
                <td className="py-2 px-4 text-lg">{paciente.titulo}</td>
                <td className="py-2 px-4 text-lg">{paciente.categoria}</td>
                <td className="py-2 px-4 text-lg">{paciente.descricao}</td>
                <td className="py-2 px-4">
                  <button
                    className="bg-green-600 hover:bg-green-500 text-zinc-50 px-3 py-1 rounded-md cursor-pointer"
                    onClick={() => {
                      setPacienteSelecionado(paciente);
                      setMostrarModal(true);
                    }}
                  >
                    Detalhes
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        {pacientes.length === 0 && (
          <p className="text-center text-gray-500 mt-4">
            Nenhum paciente cadastrado.
          </p>
        )}
      </div>

      {mostrarModal && pacienteSelecionado && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-lg flex flex-col gap-4 w-full max-w-md mx-4">
            <h2 className="text-xl font-bold text-gray-800">
              Consultas de {pacienteSelecionado.titulo}
            </h2>
            <p className="text-gray-500 text-sm">
              Espécie: {pacienteSelecionado.categoria} | Raça:{' '}
              {pacienteSelecionado.raca} | Tutor: {pacienteSelecionado.descricao}
            </p>
            <div className="flex flex-col gap-2">
              {consultasDoPaciente.length === 0 ? (
                <p className="text-gray-500 text-center py-2">
                  Nenhuma consulta agendada para este paciente.
                </p>
              ) : (
                consultasDoPaciente.map((consulta) => (
                  <div
                    key={consulta.id}
                    className="flex flex-col bg-gray-100 p-3 rounded"
                  >
                    <p className="text-lg">Data: {new Date(consulta.data + 'T00:00:00').toLocaleDateString('pt-BR')}</p>
                    <p className="text-lg">Horário: {consulta.horario}</p>
                    <p className="text-lg">Motivo: {consulta.motivo}</p>
                    <p className="text-lg">Médico: Dr. Silva (CRMV 12345)</p>
                  </div>
                ))
              )}
            </div>
            <div className="flex justify-end">
              <button
                className="bg-gray-300 px-4 py-2 rounded-md cursor-pointer"
                onClick={() => setMostrarModal(false)}
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
