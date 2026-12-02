import Ionicons from '@expo/vector-icons/Ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Cadastro from '../components/Cadastro';
import { Settings } from '../components/Settings';
import { HabitosScreen } from './Screens/HabitosScreen';

export type RotasPrincipais = {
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
    <Tabs.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: '#00543C' }}>
      <Tabs.Screen
        name="Habitos"
        component={HabitosScreen}
        options={{
          title: 'Hábitos',
          tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="Configuracoes"
        component={Settings}
        options={{
          title: 'Configurações',
          tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" color={color} size={size} />,
        }}
      />
    </Tabs.Navigator>
  );
}

export function Routes() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Abas" component={Abas} options={{ headerShown: false }} />
      <Stack.Screen name="Cadastro" component={Cadastro} options={{ title: 'Cadastro', headerBackTitle: 'Voltar' }} />
    </Stack.Navigator>
  );
}
