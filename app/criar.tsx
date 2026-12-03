import { router } from "expo-router";
import { CriarHabitoScreen } from "../src/Screens/CriarHabitosScreen";
import { useHabitos } from "../src/contexts/HabitosContext";
import type { DadosHabito } from "../src/types";

export default function CriarPage() {
  const { criarHabito } = useHabitos();

  function salvar(dados: DadosHabito) {
    criarHabito(dados);
    router.replace("/");
  }

  return <CriarHabitoScreen onCriar={salvar} onVoltar={() => router.back()} />;
}
