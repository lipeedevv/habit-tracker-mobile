import { Redirect, router, useLocalSearchParams } from "expo-router";
import { DetalheHabitoScreen } from "../src/Screens/DetalheHabitoScreen";
import { useHabitos } from "../src/contexts/HabitosContext";

export default function DetalhesPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { habitos, excluirHabito } = useHabitos();
  const habito = habitos.find((item) => item.id === id);

  if (!habito) return <Redirect href="/" />;

  return (
    <DetalheHabitoScreen
      habito={habito}
      onEditar={() => router.push(`/editar?id=${encodeURIComponent(habito.id)}`)}
      onExcluir={() => { excluirHabito(habito.id); router.replace("/"); }}
      onVoltar={() => router.back()}
    />
  );
}
