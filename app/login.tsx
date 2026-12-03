import { router } from "expo-router";
import { Login } from "../components/Login";

export default function LoginPage() {
  return (
    <Login
      onLogin={() => router.replace("/")}
      onCriarConta={() => router.push("/cadastro")}
    />
  );
}
