import { router } from "expo-router";
import { Settings } from "../components/Settings";

export default function ConfiguracoesPage() {
  return (
    <Settings
      onVoltar={() => router.replace("/")}
      onExcluirConta={() => router.replace("/login")}
    />
  );
}
