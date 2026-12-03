import { createContext, useContext, useState, type ReactNode } from "react";
import type { DadosHabito, Habito } from "../types";

type HabitosContextValue = {
  habitos: Habito[];
  concluidosHoje: string[];
  criarHabito: (dados: DadosHabito) => string;
  editarHabito: (id: string, dados: DadosHabito) => void;
  excluirHabito: (id: string) => void;
  alternarConclusao: (id: string) => void;
};

const HabitosContext = createContext<HabitosContextValue | null>(null);

function chaveData(data: Date) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

export function HabitosProvider({ children }: { children: ReactNode }) {
  const [habitos, setHabitos] = useState<Habito[]>([]);
  const [conclusoes, setConclusoes] = useState<string[]>([]);
  const hoje = chaveData(new Date());
  const concluidosHoje = conclusoes
    .filter((chave) => chave.startsWith(`${hoje}:`))
    .map((chave) => chave.slice(11));

  function criarHabito(dados: DadosHabito) {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setHabitos((lista) => [...lista, {
      id,
      ...dados,
      criadoEm: new Date().toISOString(),
      sequencia: 0,
      totalConclusoes: 0,
    }]);
    return id;
  }

  function editarHabito(id: string, dados: DadosHabito) {
    setHabitos((lista) => lista.map((habito) => habito.id === id ? { ...habito, ...dados } : habito));
  }

  function excluirHabito(id: string) {
    setHabitos((lista) => lista.filter((habito) => habito.id !== id));
    setConclusoes((lista) => lista.filter((chave) => !chave.endsWith(`:${id}`)));
  }

  function alternarConclusao(id: string) {
    const chave = `${hoje}:${id}`;
    const estavaConcluido = conclusoes.includes(chave);
    setConclusoes((lista) => estavaConcluido
      ? lista.filter((item) => item !== chave)
      : [...lista, chave]);
    setHabitos((lista) => lista.map((habito) => habito.id === id
      ? { ...habito, totalConclusoes: Math.max(0, habito.totalConclusoes + (estavaConcluido ? -1 : 1)) }
      : habito));
  }

  return (
    <HabitosContext.Provider value={{ habitos, concluidosHoje, criarHabito, editarHabito, excluirHabito, alternarConclusao }}>
      {children}
    </HabitosContext.Provider>
  );
}

export function useHabitos() {
  const contexto = useContext(HabitosContext);
  if (!contexto) throw new Error("useHabitos deve ser usado dentro de HabitosProvider.");
  return contexto;
}
