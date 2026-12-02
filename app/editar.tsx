import { useState } from "react";
import { EditarHabitoScreen } from "../src/Screens/EditarHabitosScreen";
import { DadosHabito, Habito } from "../src/types";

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

export default function EditarPage({ navigation }: any) {
    const [habito, setHabito] = useState<Habito>(HABITO_EXEMPLO);

    function handleSalvarEdicao(dados: DadosHabito) {
        setHabito((atual) => ({ ...atual, ...dados }));
        navigation?.navigate("Home");
    }

    return (
        <EditarHabitoScreen
        habito={habito}
        onSalvarEdicao={handleSalvarEdicao}
        onVoltar={() => navigation?.navigate("Home")}
        />
    );
}