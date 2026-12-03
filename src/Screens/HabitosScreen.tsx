import { useRouter } from "expo-router";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Home from "../../components/Home";
import { useHabitos } from "../contexts/HabitosContext";

export function HabitosScreen() {
  const router = useRouter();
  const { habitos, concluidosHoje, alternarConclusao } = useHabitos();

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.container}>
      <Home
        habitos={habitos}
        concluidosHoje={concluidosHoje}
        onAlternarConclusao={alternarConclusao}
        onAbrirHabito={(habito) => router.push(`/detalhes?id=${encodeURIComponent(habito.id)}`)}
        onAdicionar={() => router.push("/criar")}
        onAbrirConfiguracoes={() => router.push("/configuracoes")}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
