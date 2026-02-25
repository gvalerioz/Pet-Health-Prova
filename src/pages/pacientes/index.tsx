import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

interface TipoPaciente extends TipoFormulario {
  id: string;
}

const regrasTarefas = z.object({
  titulo: z.string().min(1, 'Campo obrigatório'),
  categoria: z.enum(['Cachorro', 'Gato', 'Cavalo']),
  raca: z.string().min(1, 'Campo obrigatório'),
  descricao: z
    .string()
    .min(1, 'Campo obrigatório')
    .max(100, 'Máximo de 100 caracteres'),
});

type TipoFormulario = z.infer<typeof regrasTarefas>;

export function Pacientes() {
  const [pacientes, setPacientes] = useState<TipoPaciente[]>([]);
  const [sucesso, setSucesso] = useState(false);
  useEffect(() => {
    const pacientesArmazenados = localStorage.getItem('tarefas');
    if (pacientesArmazenados === null) {
      return setPacientes([]);
    }
    setPacientes(JSON.parse(pacientesArmazenados));
  }, []);

  const configFormulario = {
    resolver: zodResolver(regrasTarefas)};

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<TipoFormulario>(configFormulario);

  function enviaFormulario(valoresInput: TipoFormulario) {
    const novoPaciente: TipoPaciente = {
      ...valoresInput,
      id: Math.random().toString(36).replace(/^0\./, '').slice(0, 8),
    };
    const novosPacientes = [...pacientes, novoPaciente];
    setPacientes(novosPacientes);
    localStorage.setItem('tarefas', JSON.stringify(novosPacientes));
    reset();
    setSucesso(true);
    setTimeout(() => setSucesso(false), 3000);
  }

  return (
    <div className="flex flex-col w-screen items-center justify-center p-4 md:p-6 gap-4">
      {sucesso && (
        <div className="w-full max-w-md bg-green-100 border border-green-600 text-green-800 px-4 py-3 rounded-xl text-center font-semibold">
          Pet cadastrado com sucesso!
        </div>
      )}
      <div className="border border-gray-500/35 bg-white rounded-xl shadow-md p-8 w-full max-w-md">
        <div className="flex flex-col items-center mb-6">
          <img
            src="./public/logo.png"
            alt="Logo do PetHeath Life"
            className="w-12 h-12 mb-3"
          />
          <h1 className="text-3xl font-bold text-gray-800">Cadastrar Pet</h1>
          <p className="text-gray-500 mt-1 text-center">
            Preencha os dados do pet e seu tutor.
          </p>
        </div>

        <form onSubmit={handleSubmit(enviaFormulario)} className="space-y-4">
          <div>
            <label htmlFor="titulo" className="flex flex-col gap-2 w-full">
              Nome do Pet
              <input
                type="text"
                className="p-2 border"
                placeholder="Ex: Rex"
                {...register('titulo')}
              />
              {errors.titulo && (
                <span className="text-red-500 text-sm">
                  {errors.titulo.message}
                </span>
              )}
            </label>
          </div>

          <div>
            <label htmlFor="categoria" className="flex flex-col gap-2 w-full">
              Espécie
              <select {...register('categoria')} className="w-full p-2 border">
                <option value="">Selecione</option>
                <option value="Cachorro">Cachorro</option>
                <option value="Gato">Gato</option>
                <option value="Cavalo">Cavalo</option>
              </select>
              {errors.categoria && (
                <span className="text-red-500 text-sm">
                  {errors.categoria.message}
                </span>
              )}
            </label>
          </div>

          <div>
            <label htmlFor="raca" className="flex flex-col gap-2 w-full">
              Raça
              <input
                type="text"
                className="p-2 border"
                placeholder="Ex: Labrador"
                {...register('raca')}
              />
              {errors.raca && (
                <span className="text-red-500 text-sm">
                  {errors.raca.message}
                </span>
              )}
            </label>
          </div>

          <div>
            <label htmlFor="descricao" className="flex flex-col gap-2 w-full">
              Nome do Tutor
              <input
                type="text"
                className="p-2 border"
                placeholder="Ex: João Silva"
                {...register('descricao')}
              />
              {errors.descricao && (
                <span className="text-red-500 text-sm">
                  {errors.descricao.message}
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
              Cadastrar
            </button>
          </div>
        </form>
      </div>

    </div>
  );
}


