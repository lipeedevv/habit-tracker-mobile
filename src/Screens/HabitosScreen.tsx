import { useState } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RotasPrincipais } from "../routes";
import Home from "../../components/Home";
import { NovoHabitoScreen } from "./NovoHabitoScreen";
import { DetalheHabitoScreen } from "./DetalheHabitoScreen";
import type { DadosHabito, Habito } from "../types";

type Props = NativeStackScreenProps<RotasPrincipais, "Home">;
type Tela = "home" | "novo" | "detalhe";

function chaveData(data: Date) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

export function HabitosScreen({ navigation }: Props) {
  const [tela, setTela] = useState<Tela>("home");
  const [habitos, setHabitos] = useState<Habito[]>([]);
  const [habitoSelecionado, setHabitoSelecionado] = useState<Habito | null>(null);
  const [editando, setEditando] = useState(false);
  const [conclusoes, setConclusoes] = useState<string[]>([]);
  const hoje = chaveData(new Date());
  const concluidosHoje = conclusoes.filter((chave) => chave.startsWith(`${hoje}:`)).map((chave) => chave.slice(11));

  function salvar(dados: DadosHabito) {
    if (editando && habitoSelecionado) {
      const atualizado = { ...habitoSelecionado, ...dados };
      setHabitos((lista) => lista.map((habito) => habito.id === atualizado.id ? atualizado : habito));
      setHabitoSelecionado(atualizado);
    } else {
      setHabitos((lista) => [...lista, {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        ...dados,
        criadoEm: new Date().toISOString(),
        sequencia: 0,
        totalConclusoes: 0,
      }]);
    }
    setEditando(false);
    setTela("home");
  }

  function alternarConclusao(id: string) {
    const chave = `${hoje}:${id}`;
    const estavaConcluido = conclusoes.includes(chave);
    setConclusoes((lista) => estavaConcluido ? lista.filter((item) => item !== chave) : [...lista, chave]);
    setHabitos((lista) => lista.map((habito) => habito.id === id
      ? { ...habito, totalConclusoes: Math.max(0, habito.totalConclusoes + (estavaConcluido ? -1 : 1)) }
      : habito));
  }

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.container}>
      {tela === "home" && <Home
        habitos={habitos}
        concluidosHoje={concluidosHoje}
        onAlternarConclusao={alternarConclusao}
        onAbrirHabito={(habito) => { setHabitoSelecionado(habito); setTela("detalhe"); }}
        onAbrirConfiguracoes={() => navigation.navigate("Configuracoes")}
        onAdicionar={() => { setEditando(false); setTela("novo"); }}
      />}
      {tela === "detalhe" && habitoSelecionado && <DetalheHabitoScreen
        habito={habitoSelecionado}
        onVoltar={() => setTela("home")}
        onEditar={() => { setEditando(true); setTela("novo"); }}
        onExcluir={() => {
          setHabitos((lista) => lista.filter((habito) => habito.id !== habitoSelecionado.id));
          setConclusoes((lista) => lista.filter((chave) => !chave.endsWith(`:${habitoSelecionado.id}`)));
          setHabitoSelecionado(null);
          setTela("home");
        }}
      />}
      {tela === "novo" && <NovoHabitoScreen
        key={editando ? `editar-${habitoSelecionado?.id}` : "novo"}
        habitoInicial={editando ? habitoSelecionado : null}
        onSalvar={salvar}
        onVoltar={() => { setEditando(false); setTela("home"); }}
      />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
