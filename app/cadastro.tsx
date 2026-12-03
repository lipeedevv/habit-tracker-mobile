import { router } from "expo-router";
import Cadastro from "../components/Cadastro";

export default function CadastroPage() {
  return (
    <Cadastro
      onConcluir={() => router.replace("/login")}
      onVoltarLogin={() => router.replace("/login")}
    />
  );
}
