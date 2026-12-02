<<<<<<< HEAD
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Alert, StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { CriarHabitoScreen } from "./src/Screens/CriarHabitosScreen";
import { DetalheHabitoScreen } from "./src/Screens/DetalheHabitoScreen";
import { EditarHabitoScreen } from "./src/Screens/EditarHabitosScreen";
import { colors } from "./src/theme";
import { DadosHabito, Habito } from "./src/types";

type TelaFluxo = "detalhe" | "editar";

const HABITO_EXEMPLO: Habito = {
  id: "1",
  titulo: "Beber 2L de água",
  categoria: "Saúde",
  frequencia: "diario",
  diasSemana: [0, 1, 2, 3, 4, 5, 6],
  criadoEm: new Date().toISOString(),
  sequencia: 5,
  totalConclusoes: 12,
};

// Mude para "detalhe" se quiser abrir diretamente no fluxo Detalhes <-> Editar
const MODO_TELA: "criar" | TelaFluxo = "criar";

export default function App() {
  const [telaFluxo, setTelaFluxo] = useState<TelaFluxo>("detalhe");
  const [habito, setHabito] = useState<Habito>(HABITO_EXEMPLO);

  function criarHabito(dados: DadosHabito) {
    setHabito({
      id: Date.now().toString(),
      ...dados,
      criadoEm: new Date().toISOString(),
      sequencia: 0,
      totalConclusoes: 0,
    });
    Alert.alert("Sucesso", "Hábito salvo!");
  }

  function salvarEdicaoHabito(dados: DadosHabito) {
    setHabito((atual) => ({ ...atual, ...dados }));
    setTelaFluxo("detalhe");
  }

  function excluirHabito() {
    Alert.alert("Excluir", "Ação de excluir acionada.");
  }

  if (MODO_TELA === "criar") {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <StatusBar style="dark" />
          <CriarHabitoScreen onCriar={criarHabito} />
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />

        {telaFluxo === "detalhe" ? (
          <DetalheHabitoScreen
            habito={habito}
            onEditar={() => setTelaFluxo("editar")}
            onExcluir={excluirHabito}
          />
        ) : (
          <EditarHabitoScreen
            habito={habito}
            onSalvarEdicao={salvarEdicaoHabito}
            onVoltar={() => setTelaFluxo("detalhe")}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
=======
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Routes } from './src/routes';

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Routes />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
>>>>>>> origin/iasmim
