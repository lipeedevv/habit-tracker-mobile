import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Botao } from "../Components/Botao";
import { CampoTexto } from "../Components/CampoTexto";
import { Chip } from "../Components/Chip";
import { Header } from "../Components/Header";
import { SecaoFormulario } from "../Components/SecaoFormulario";
import { SeletorDias } from "../Components/SeletorDias";
import { CATEGORIAS, TODOS_OS_DIAS } from "../constants";
import { colors, spacing } from "../theme";
import { Categoria, DadosHabito, Frequencia } from "../types";

type CriarHabitoScreenProps = {
  onCriar: (dados: DadosHabito) => void;
  onVoltar?: () => void;
};

export function CriarHabitoScreen({
  onCriar,
  onVoltar = () => {},
}: CriarHabitoScreenProps) {
  const [titulo, setTitulo] = useState("");
  const [categoria, setCategoria] = useState<Categoria>("Saúde");
  const [frequencia, setFrequencia] = useState<Frequencia>("diario");
  const [dias, setDias] = useState<number[]>(TODOS_OS_DIAS);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  function alterarTitulo(texto: string) {
    setTitulo(texto);
    setErro("");
    setSucesso("");
  }

  function alternarDia(indice: number) {
    setErro("");
    setSucesso("");
    setDias((atual) =>
      atual.includes(indice)
        ? atual.filter((dia) => dia !== indice)
        : [...atual, indice].sort((a, b) => a - b)
    );
  }

  function criar() {
    const tituloLimpo = titulo.trim();

    if (tituloLimpo === "") {
      setErro("Informe um título para o hábito.");
      return;
    }

    if (frequencia === "semana" && dias.length === 0) {
      setErro("Selecione pelo menos um dia da semana.");
      return;
    }

    onCriar({
      titulo: tituloLimpo,
      categoria,
      frequencia,
      diasSemana: frequencia === "diario" ? TODOS_OS_DIAS : dias,
    });

    setTitulo("");
    setCategoria("Saúde");
    setFrequencia("diario");
    setDias(TODOS_OS_DIAS);
    setErro("");
    setSucesso("Hábito salvo!");
  }

  return (
    <View style={styles.tela}>
      <Header titulo="Novo hábito" onVoltar={onVoltar} />

      <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
        <CampoTexto
          rotulo="Título"
          obrigatorio
          placeholder="Ex.: Beber 2L de água"
          value={titulo}
          onChangeText={alterarTitulo}
        />

        <SecaoFormulario titulo="Categoria">
          <View style={styles.chips}>
            {CATEGORIAS.map((item) => (
              <Chip
                key={item}
                texto={item}
                selecionado={categoria === item}
                onPress={() => {
                  setSucesso("");
                  setCategoria(item);
                }}
              />
            ))}
          </View>
        </SecaoFormulario>

        <SecaoFormulario titulo="Frequência">
          <View style={styles.chips}>
            <Chip
              grande
              texto="Diário"
              selecionado={frequencia === "diario"}
              onPress={() => {
                setErro("");
                setSucesso("");
                setFrequencia("diario");
              }}
              style={styles.metade}
            />
            <Chip
              grande
              texto="Dias da semana"
              selecionado={frequencia === "semana"}
              onPress={() => {
                setErro("");
                setSucesso("");
                setFrequencia("semana");
              }}
              style={styles.metade}
            />
          </View>
        </SecaoFormulario>

        {frequencia === "semana" && <SeletorDias selecionados={dias} onAlternar={alternarDia} />}

        {erro !== "" && <Text style={styles.erro}>{erro}</Text>}
        {sucesso !== "" && <Text style={styles.sucesso}>{sucesso}</Text>}

        <Botao texto="Salvar hábito" onPress={criar} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: colors.background,
  },
  conteudo: {
    padding: spacing.lg,
    gap: 20,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  metade: {
    flex: 1,
  },
  erro: {
    fontSize: 14,
    color: colors.danger,
  },
  sucesso: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primaryDark,
  },
});