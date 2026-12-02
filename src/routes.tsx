import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Cadastro from "../components/Cadastro";
import { Login } from "../components/Login";
import { CriarHabitoScreen } from "./Screens/CriarHabitosScreen";
import { DetalheHabitoScreen } from "./Screens/DetalheHabitoScreen";
import { EditarHabitoScreen } from "./Screens/EditarHabitosScreen";
import { Habito } from "./types";

export type RotasPrincipais = {
  Login: undefined;
  Cadastro: undefined;
  Home: undefined;
  DetalheHabito: undefined;
  EditarHabito: undefined;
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

function DetalheHabitoRota({ navigation }: any) {
  return (
    <DetalheHabitoScreen
      habito={HABITO_PADRAO}
      onEditar={() => navigation.navigate("EditarHabito")}
      onExcluir={() => navigation.goBack()}
    />
  );
}

function EditarHabitoRota({ navigation }: any) {
  return (
    <EditarHabitoScreen
      habito={HABITO_PADRAO}
      onSalvarEdicao={() => navigation.navigate("DetalheHabito")}
      onVoltar={() => navigation.goBack()}
    />
  );
}

function CriarHabitoRota() {
  return (
    <CriarHabitoScreen
      onCriar={() => {}}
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
      <Stack.Screen name="Home" component={CriarHabitoRota} />
      <Stack.Screen name="DetalheHabito" component={DetalheHabitoRota} />
      <Stack.Screen name="EditarHabito" component={EditarHabitoRota} />
    </Stack.Navigator>
  );
}