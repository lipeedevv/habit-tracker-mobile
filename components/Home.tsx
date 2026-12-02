import { StatusBar } from "expo-status-bar";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { Habito } from "../src/types";
import { descreverFrequencia } from "../src/Utils/data";

type HomeProps = {
  habitos: Habito[];
  concluidosHoje: string[];
  onAlternarConclusao: (id: string) => void;
  onAbrirHabito: (habito: Habito) => void;
  onAdicionar: () => void;
  onAbrirConfiguracoes?: () => void;
};

const formatoData = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" });

export default function Home({ habitos, concluidosHoje, onAlternarConclusao, onAbrirHabito, onAdicionar, onAbrirConfiguracoes }: HomeProps) {
  const agora = new Date();
  const hoje = agora.getDay();
  const habitosDeHoje = habitos.filter((habito) => habito.frequencia === "diario" || habito.diasSemana.includes(hoje));
  const data = formatoData.format(agora);
  const dataFormatada = data.charAt(0).toUpperCase() + data.slice(1);
  const concluidos = habitosDeHoje.filter((habito) => concluidosHoje.includes(habito.id)).length;
  const progresso = habitosDeHoje.length ? Math.round((concluidos / habitosDeHoje.length) * 100) : 0;

  return (
    <View style={styles.tela}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.conteudo}>
        <View style={styles.cabecalho}>
          <View style={styles.linhaTopo}>
            <Text style={styles.marca}>HABIT TRACKER</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Configurações" onPress={onAbrirConfiguracoes}><Ionicons name="settings-outline" size={24} color="#FFFFFF" /></Pressable>
          </View>
          <Text accessibilityRole="header" style={styles.data}>{dataFormatada}</Text>
          <View style={styles.linhaProgresso}>
            <Text style={styles.textoClaro}>Progresso de hoje</Text>
            <Text style={styles.textoClaro}>{progresso}%</Text>
          </View>
          <View accessibilityRole="progressbar" accessibilityLabel="Progresso de hoje" accessibilityValue={{ min: 0, max: 100, now: progresso }} style={styles.barra}>
            <View style={[styles.preenchimento, { width: `${progresso}%` }]} />
          </View>
        </View>
        <View style={styles.lista}>
          <Text accessibilityRole="header" style={styles.titulo}>Hábitos de hoje</Text>
          {habitosDeHoje.length === 0 && <View style={styles.vazio}>
            <Text style={styles.titulo}>Nenhum hábito para hoje</Text>
            <Text style={styles.secundario}>Toque no + para criar o primeiro.</Text>
          </View>}
          {habitosDeHoje.map((habito) => {
            const concluido = concluidosHoje.includes(habito.id);
            return <View key={habito.id} style={[styles.cartao, concluido && styles.cartaoConcluido]}>
              <Pressable accessibilityRole="checkbox" accessibilityLabel={habito.titulo} accessibilityState={{ checked: concluido }} onPress={() => onAlternarConclusao(habito.id)} style={styles.botaoConclusao}>
                <View style={[styles.circulo, concluido && styles.marcado]}>{concluido && <Text style={styles.check}>✓</Text>}</View>
              </Pressable>
              <Pressable accessibilityRole="button" onPress={() => onAbrirHabito(habito)} style={styles.detalhes}>
                <Text style={styles.titulo}>{habito.titulo}</Text>
                <Text style={styles.secundario}>{habito.categoria} · {descreverFrequencia(habito.frequencia, habito.diasSemana)}</Text>
              </Pressable>
            </View>;
          })}
        </View>
      </ScrollView>
      <Pressable accessibilityRole="button" accessibilityLabel="Criar hábito" onPress={onAdicionar} style={styles.botaoAdicionar}>
        <Text style={styles.mais}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#F4FAF6" },
  conteudo: { paddingBottom: 100 },
  cabecalho: { backgroundColor: "#074835", borderBottomLeftRadius: 24, borderBottomRightRadius: 24, paddingHorizontal: 24, paddingTop: 24, paddingBottom: 24 },
  linhaTopo: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  marca: { color: "#BEEBD0", fontSize: 12, fontWeight: "600", letterSpacing: 1.4 },
  data: { color: "#FFFFFF", fontSize: 24, fontWeight: "700", marginTop: 12 },
  linhaProgresso: { flexDirection: "row", justifyContent: "space-between", marginTop: 28, marginBottom: 10 },
  textoClaro: { color: "#FFFFFF", fontSize: 14 },
  barra: { height: 12, borderRadius: 6, backgroundColor: "#347662", overflow: "hidden" },
  preenchimento: { height: "100%", backgroundColor: "#73DC8D" },
  lista: { width: "100%", maxWidth: 480, alignSelf: "center", padding: 24, gap: 12 },
  vazio: { alignItems: "center", marginTop: 36, gap: 4 },
  titulo: { color: "#102E26", fontSize: 16, fontWeight: "600" },
  secundario: { color: "#486359", fontSize: 14 },
  cartao: { flexDirection: "row", alignItems: "center", gap: 14, borderWidth: 1, borderColor: "#D2E2D8", borderRadius: 18, padding: 14 },
  cartaoConcluido: { backgroundColor: "#E3F5E8" },
  botaoConclusao: { padding: 2 },
  detalhes: { flex: 1, gap: 3 },
  circulo: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: "#60776D", alignItems: "center", justifyContent: "center" },
  marcado: { backgroundColor: "#287C40", borderColor: "#287C40" },
  check: { color: "#FFFFFF", fontWeight: "700" },
  mais: { color: "#102E26", fontSize: 34 },
  botaoAdicionar: { position: "absolute", right: 24, bottom: 36, width: 60, height: 60, borderRadius: 30, backgroundColor: "#43BB61", alignItems: "center", justifyContent: "center" },
});
