import Ionicons from "@expo/vector-icons/Ionicons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Cadastro from "../components/Cadastro";
import { Login } from "../components/Login";
import { Settings } from "../components/Settings";
import { HabitosScreen } from "./Screens/HabitosScreen";

export type RotasPrincipais = {
  Login: undefined;
  Abas: undefined;
  Cadastro: undefined;
};

export type RotasAbas = {
  Habitos: undefined;
  Configuracoes: undefined;
};

const Stack = createNativeStackNavigator<RotasPrincipais>();
const Tabs = createBottomTabNavigator<RotasAbas>();

function Abas() {
  return (
    <Tabs.Navigator tabBar={() => null} screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="Habitos"
        component={HabitosScreen}
        options={{
          title: "Hábitos",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="Configuracoes"
        component={Settings}
        options={{
          title: "Configurações",
          tabBarButton: () => null,
          tabBarItemStyle: { display: "none" },
        }}
      />
    </Tabs.Navigator>
  );
}

export function Routes() {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen
        name="Login"
        component={Login}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Abas"
        component={Abas}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Cadastro"
        component={Cadastro}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
