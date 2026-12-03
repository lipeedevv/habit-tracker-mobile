import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Platform,
  ScrollView,
  Pressable,
  Modal,
  TextInput,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button, BUTTON_PRIMARY, BUTTON_SECONDARY } from "./button";

type SettingsProps = {
  onVoltar?: () => void;
  onExcluirConta?: () => void;
};

export function Settings({ onVoltar, onExcluirConta }: SettingsProps) {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const [nome, setNome] = useState("Visitante");
  const [email, setEmail] = useState("");
  const [novoNome, setNovoNome] = useState("");
  const [novoEmail, setNovoEmail] = useState("");
  const [modalVisivel, setModalVisivel] = useState(false);

  function handleVoltar() {
    if (onVoltar) {
      onVoltar();
      return;
    }
    navigation.navigate("Home");
  }

  function irParaLogin() {
    if (onExcluirConta) {
      onExcluirConta();
      return;
    }
    navigation.navigate("Login");
  }

  function handleExcluirConta() {
    if (Platform.OS === "web" && typeof window !== "undefined") {
      const confirmado = window.confirm(
        "Tem certeza de que deseja excluir sua conta? Essa ação não pode ser desfeita."
      );
      if (confirmado) {
        irParaLogin();
      }
      return;
    }

    Alert.alert(
      "Excluir conta",
      "Tem certeza de que deseja excluir sua conta? Essa ação não pode ser desfeita.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: irParaLogin,
        },
      ]
    );
  }

  function abrirEdicao() {
    setNovoNome(nome === "Visitante" ? "" : nome);
    setNovoEmail(email);
    setModalVisivel(true);
  }

  function salvarInformacoes() {
    if (novoNome.trim() === "" || novoEmail.trim() === "") {
      Alert.alert("Atenção", "Preencha todos os campos.");
      return;
    }

    setNome(novoNome.trim());
    setEmail(novoEmail.trim());
    setModalVisivel(false);

    Alert.alert("Sucesso", "Informações atualizadas!");
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingTop: styles.content.paddingTop + insets.top },
      ]}
    >
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          onPress={handleVoltar}
          hitSlop={8}
          style={{ zIndex: 1 }}
        >
          <Text style={styles.back}>← Voltar</Text>
        </Pressable>

        <Text style={styles.title}>Configurações</Text>
      </View>

      <View style={styles.profile}>
        <Pressable style={styles.photo}>
          <Text style={styles.photoText}>Alterar foto</Text>
        </Pressable>

        <Text style={styles.name}>{nome}</Text>
      </View>

      <Text style={styles.subtitle}>Informações da conta</Text>

      <View style={styles.account}>
        <View style={styles.info}>
          <Text style={styles.label}>Nome</Text>
          <Text style={styles.description}>{nome}</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.label}>E-mail</Text>
          <Text style={styles.description}>
            {email || "Nenhum e-mail cadastrado"}
          </Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.label}>Tipo de conta</Text>
          <Text style={styles.description}>Conta local</Text>
        </View>

        <View style={styles.actionRow}>
          <View style={styles.actionItem}>
            <Button
              text="Editar informações"
              type={BUTTON_SECONDARY}
              onClick={abrirEdicao}
            />
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={handleExcluirConta}
            style={styles.deleteButton}
          >
            <Text style={styles.deleteButtonText}>Excluir conta</Text>
          </Pressable>
        </View>
      </View>

      <Modal
        visible={modalVisivel}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisivel(false)}
      >
        <View style={styles.modalFundo}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Editar informações</Text>

            <Text style={styles.label}>Nome</Text>
            <TextInput
              style={styles.input}
              placeholder="Digite seu nome"
              value={novoNome}
              onChangeText={setNovoNome}
            />

            <Text style={styles.label}>E-mail</Text>
            <TextInput
              style={styles.input}
              placeholder="Digite seu e-mail"
              keyboardType="email-address"
              autoCapitalize="none"
              value={novoEmail}
              onChangeText={setNovoEmail}
            />

            <Button
              text="Salvar alterações"
              type={BUTTON_PRIMARY}
              onClick={salvarInformacoes}
            />

            <Button
              text="Cancelar"
              type={BUTTON_SECONDARY}
              onClick={() => setModalVisivel(false)}
            />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7FCF8",
  },

  content: {
    width: "100%",
    padding: 20,
    paddingTop: 30,
    paddingBottom: 40,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    height: 35,
    position: "relative",
  },

  back: {
    fontSize: 13,
    color: "#222222",
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222222",
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
  },

  profile: {
    alignItems: "center",
    marginTop: 30,
    marginBottom: 30,
  },

  photo: {
    width: 95,
    height: 95,
    borderRadius: 50,
    backgroundColor: "#DDDDDD",
    justifyContent: "center",
    alignItems: "center",
  },

  photoText: {
    fontSize: 10,
    color: "#555555",
  },

  name: {
    fontSize: 13,
    marginTop: 12,
    color: "#222222",
  },

  subtitle: {
    fontSize: 12,
    color: "#222222",
    marginBottom: 10,
  },

  account: {
    borderWidth: 1,
    borderColor: "#C5D0CA",
    borderRadius: 16,
    padding: 15,
  },

  info: {
    marginBottom: 18,
  },

  label: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 5,
  },

  description: {
    fontSize: 12,
    color: "#999999",
  },

  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 5,
  },

  actionItem: {
    flex: 1,
  },

  deleteButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D9534F",
    backgroundColor: "#FFF5F5",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  deleteButtonText: {
    color: "#C9302C",
    fontSize: 13,
    fontWeight: "bold",
  },

  modalFundo: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },

  modal: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#073E32",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#C5D0CA",
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    marginBottom: 16,
    color: "#222222",
  },
});