import { router } from "expo-router";
import { useState } from "react";
import { Alert, Platform } from "react-native";
import { DetalheHabitoScreen } from "../src/Screens/DetalheHabitoScreen";
import { Habito } from "../src/types";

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

function notificar(titulo: string, mensagem: string) {
    if (Platform.OS === "web" && typeof window !== "undefined") {
        window.alert(`${titulo}: ${mensagem}`);
        return;
    }
    Alert.alert(titulo, mensagem);
}

export default function DetalhesPage({ navigation }: any) {
    const [habito] = useState<Habito>(HABITO_EXEMPLO);

    return (
        <DetalheHabitoScreen
            habito={habito}
            onEditar={() => navigation?.navigate("EditarHabito")}
            onExcluir={() => notificar("Excluir", "Ação de excluir acionada.")}
            onVoltar={() => navigation?.navigate("Home")}
        />
    );
}