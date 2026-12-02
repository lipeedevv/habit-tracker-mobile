import { Redirect, router, useLocalSearchParams } from "expo-router";
import { EditarHabitoScreen } from "../src/Screens/EditarHabitosScreen";
import { useHabitos } from "../src/contexts/HabitosContext";
import type { DadosHabito } from "../src/types";

export default function EditarPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { habitos, editarHabito } = useHabitos();
  const habito = habitos.find((item) => item.id === id);

  if (!habito) return <Redirect href="/" />;
  const habitoId = habito.id;

  function salvar(dados: DadosHabito) {
    editarHabito(habitoId, dados);
    router.replace(`/detalhes?id=${encodeURIComponent(habitoId)}`);
  }

  return (
    <EditarHabitoScreen
      key={habitoId}
      habito={habito}
      onSalvarEdicao={salvar}
      onVoltar={() => router.back()}
    />
  );
}
