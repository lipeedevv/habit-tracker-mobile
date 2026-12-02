import { useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Cadastro from "../components/Cadastro";
import { Login } from "../components/Login";
import { CriarHabitoScreen } from "./Screens/CriarHabitosScreen";
import { DetalheHabitoScreen } from "./Screens/DetalheHabitoScreen";
import { EditarHabitoScreen } from "./Screens/EditarHabitosScreen";
import { Settings } from "../components/Settings"; // ajuste o caminho se estiver em outra pasta
import { Habito } from "./types";
import Home from "../components/Home";

export type RotasPrincipais = {
  Login: undefined;
  Cadastro: undefined;
  Home: undefined;
  CriarHabito: undefined;
  DetalheHabito: undefined;
  EditarHabito: undefined;
  Configuracoes: undefined;
};

const Stack = createNativeStackNavigator<RotasPrincipais>();

const HABITO_PADRAO: Habito = {
  id: "1",
  titulo: "Beber 2L de água",
  categoria: "Saúde",
  frequencia: "diario",
  diasSemana: [0, 1, 2, 3, 4, 5, 6],
  criadoEm: new Date().toISOString(),
  sequencia: 0,
  totalConclusoes: 0,
};

function HomeRota({ navigation }: any) {
  const [habitos] = useState<Habito[]>([HABITO_PADRAO]);
  const [concluidosHoje, setConcluidosHoje] = useState<string[]>([]);

  function alternarConclusao(id: string) {
    setConcluidosHoje((anteriores) =>
      anteriores.includes(id)
        ? anteriores.filter((item) => item !== id)
        : [...anteriores, id]
    );
  }

  return (
    <Home
      habitos={habitos}
      concluidosHoje={concluidosHoje}
      onAlternarConclusao={alternarConclusao}
      onAbrirHabito={() => navigation.navigate("DetalheHabito")}
      onAbrirConfiguracoes={() => navigation.navigate("Configuracoes")}
      onAdicionar={() => navigation.navigate("CriarHabito")}
    />
  );
}

function ConfiguracoesRota({ navigation }: any) {
  return (
    <Settings
      onVoltar={() => navigation.navigate("Home")}
      onExcluirConta={() =>
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        })
      }
    />
  );
}

function DetalheHabitoRota({ navigation }: any) {
  return (
    <DetalheHabitoScreen
      habito={HABITO_PADRAO}
      onEditar={() => navigation.navigate("EditarHabito")}
      onExcluir={() => navigation.navigate("Home")}
      onVoltar={() => navigation.navigate("Home")}
    />
  );
}

function EditarHabitoRota({ navigation }: any) {
  return (
    <EditarHabitoScreen
      habito={HABITO_PADRAO}
      onSalvarEdicao={() => navigation.navigate("Home")}
      onVoltar={() => navigation.navigate("Home")}
    />
  );
}

function CriarHabitoRota({ navigation }: any) {
  return (
    <CriarHabitoScreen
      onCriar={() => navigation.navigate("Home")}
      onVoltar={() => navigation.navigate("Home")}
    />
  );
}

export function Routes() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Cadastro" component={Cadastro} />
      <Stack.Screen name="Home" component={HomeRota} />
      <Stack.Screen name="CriarHabito" component={CriarHabitoRota} />
      <Stack.Screen name="DetalheHabito" component={DetalheHabitoRota} />
      <Stack.Screen name="EditarHabito" component={EditarHabitoRota} />
      <Stack.Screen name="Configuracoes" component={ConfiguracoesRota} />
    </Stack.Navigator>
  );
}