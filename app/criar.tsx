import { Alert, Platform } from "react-native";
import { CriarHabitoScreen } from "../src/Screens/CriarHabitosScreen";
import { DadosHabito } from "../src/types";

function notificar(titulo: string, mensagem: string) {
    if (Platform.OS === "web" && typeof window !== "undefined") {
        window.alert(`${titulo}: ${mensagem}`);
        return;
    }
    Alert.alert(titulo, mensagem);
}

export default function CriarPage() {
    function handleCriar(dados: DadosHabito) {
        console.log("Hábito criado:", dados);
        notificar("Sucesso", "Hábito salvo!");
    }

    return (
        <CriarHabitoScreen
        onCriar={handleCriar}
        onVoltar={() => {}}
        />
    );
}