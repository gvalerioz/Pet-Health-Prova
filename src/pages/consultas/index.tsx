import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

interface TipoPet {
  id: string;
  titulo: string;
  categoria: string;
}

interface TipoConsulta extends TipoFormulario {
  id: string;
}

const regrasConsulta = z.object({
  petId: z.string().min(1, 'Campo obrigatório'),
  data: z.string().min(1, 'Campo obrigatório'),
  horario: z.string().min(1, 'Campo obrigatório'),
  motivo: z.string().min(1, 'Campo obrigatório'),
});

type TipoFormulario = z.infer<typeof regrasConsulta>;

export function Consultas() {
  const [pets, setPets] = useState<TipoPet[]>([]);
  const [consultas, setConsultas] = useState<TipoConsulta[]>([]);
  const [sucesso, setSucesso] = useState(false);

  useEffect(() => {
    const petsArmazenados = localStorage.getItem('tarefas');
    if (petsArmazenados !== null) {
      setPets(JSON.parse(petsArmazenados));
    }
    const consultasArmazenadas = localStorage.getItem('consultas');
    if (consultasArmazenadas !== null) {
      setConsultas(JSON.parse(consultasArmazenadas));
    }
  }, []);

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<TipoFormulario>({
    resolver: zodResolver(regrasConsulta),
  });

  function enviaFormulario(valoresInput: TipoFormulario) {
    const novaConsulta: TipoConsulta = {
      ...valoresInput,
      id: Math.random().toString(36).replace(/^0\./, '').slice(0, 8),
    };
    const novasConsultas = [...consultas, novaConsulta];
    setConsultas(novasConsultas);
    localStorage.setItem('consultas', JSON.stringify(novasConsultas));
    reset();
    setSucesso(true);
    setTimeout(() => setSucesso(false), 3000);
  }

  return (
    <div className="flex flex-col w-screen items-center justify-center p-4 md:p-6 gap-6">
      {sucesso && (
        <div className="w-full max-w-md bg-green-100 border border-green-600 text-green-800 px-4 py-3 rounded-xl text-center font-semibold">
          Consulta agendada com sucesso!
        </div>
      )}
      <div className="border border-gray-500/35 bg-white rounded-xl shadow-md p-6 w-full max-w-md">
        <div className="flex items-center gap-4">
          <img
            src="./public/doctor.png"
            alt="Médico Veterinário"
            className="w-12 h-12"
          />
          <div>
            <h2 className="text-xl font-bold text-gray-800">Dr. Silva</h2>
            <p className="text-gray-500 text-sm">CRMV: 12345</p>
            <p className="text-gray-500 text-sm">Clínica Geral Veterinária</p>
          </div>
        </div>
      </div>

      <div className="border border-gray-500/35 bg-white rounded-xl shadow-md p-8 w-full max-w-md">
        <div className="flex flex-col items-center mb-6">
          <img
            src="./public/calendar.png"
            alt="Agendar Consulta"
            className="w-12 h-12 mb-3"
          />
          <h1 className="text-3xl font-bold text-gray-800">Agendar Consulta</h1>
          <p className="text-gray-500 mt-1 text-center">
            Selecione o pet e preencha os detalhes da consulta.
          </p>
        </div>

        <form onSubmit={handleSubmit(enviaFormulario)} className="space-y-4">
          <div>
            <label htmlFor="petId" className="flex flex-col gap-2 w-full">
              Pet
              <select {...register('petId')} className="w-full p-2 border">
                <option value="">Selecione o pet</option>
                {pets.map((pet) => (
                  <option key={pet.id} value={pet.id}>
                    {pet.titulo} ({pet.categoria})
                  </option>
                ))}
              </select>
              {errors.petId && (
                <span className="text-red-500 text-sm">
                  {errors.petId.message}
                </span>
              )}
            </label>
          </div>

          <div>
            <label htmlFor="data" className="flex flex-col gap-2 w-full">
              Data
              <input
                type="date"
                className="p-2 border"
                {...register('data')}
              />
              {errors.data && (
                <span className="text-red-500 text-sm">
                  {errors.data.message}
                </span>
              )}
            </label>
          </div>

          <div>
            <label htmlFor="horario" className="flex flex-col gap-2 w-full">
              Horário
              <input
                type="time"
                className="p-2 border"
                {...register('horario')}
              />
              {errors.horario && (
                <span className="text-red-500 text-sm">
                  {errors.horario.message}
                </span>
              )}
            </label>
          </div>

          <div>
            <label htmlFor="motivo" className="flex flex-col gap-2 w-full">
              Motivo
              <textarea
                className="p-2 border w-full"
                placeholder="Descreva o motivo da consulta..."
                rows={3}
                {...register('motivo')}
              />
              {errors.motivo && (
                <span className="text-red-500 text-sm">
                  {errors.motivo.message}
                </span>
              )}
            </label>
          </div>

          <div className="flex justify-end gap-8">
            <button
              type="reset"
              className="bg-red-500 text-zinc-50 px-4 py-2 rounded-md w-[100px] cursor-pointer"
            >
              Limpar
            </button>
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-500 text-zinc-50 px-4 py-2 rounded-md w-[100px] cursor-pointer"
            >
              Agendar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
