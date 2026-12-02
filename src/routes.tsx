import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Cadastro from "../components/Cadastro";
import { Login } from "../components/Login";
import { HabitosScreen } from "./Screens/HabitosScreen";

export type RotasPrincipais = {
  Login: undefined;
  Cadastro: undefined;
  Home: undefined;
};

const Stack = createNativeStackNavigator<RotasPrincipais>();

export function Routes() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Cadastro" component={Cadastro} />
      <Stack.Screen name="Home" component={HabitosScreen} />
    </Stack.Navigator>
  );
}