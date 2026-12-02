import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "../theme";

type HeaderProps = {
  titulo: string;
};

export function Header({ titulo }: HeaderProps) {
  return (
    <View style={styles.container}>
      <Pressable disabled accessibilityRole="button" accessibilityLabel="Voltar" accessibilityState={{ disabled: true }}>
        <Text style={styles.voltar}>← Voltar</Text>
      </Pressable>
      <Text style={styles.titulo} numberOfLines={1}>
        {titulo}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  voltar: {
    color: colors.textMuted,
    fontSize: 16,
    opacity: 0.6,
    marginRight: spacing.md,
  },
  titulo: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
});