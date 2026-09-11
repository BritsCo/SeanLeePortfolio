import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { PROFILE } from "../constants/content";
import { useTheme } from "./ThemeContext";
import { Container, IconButton, Type, openUrl, useLayout } from "./ui";

export function Footer() {
  const { colors } = useTheme();
  const router = useRouter();
  const { isMobile } = useLayout();

  return (
    <View style={[styles.footer, { borderTopColor: colors.border }]}>
      <Container style={[styles.inner, isMobile && { flexDirection: "column", alignItems: "flex-start" }]}>
        <View style={{ gap: 6 }}>
          <Text style={[Type.heading, { color: colors.text, fontSize: 15 }]}>{PROFILE.name}</Text>
          <Text style={[Type.mono, { color: colors.textMuted, fontSize: 12 }]}>
            © {new Date().getFullYear()} · Built with Expo & React Native Web
          </Text>
        </View>

        <View style={styles.right}>
          {[
            { label: "About", path: "/about" },
            { label: "Projects", path: "/projects" },
            { label: "Contact", path: "/contact" },
          ].map((l) => (
            <Pressable key={l.path} onPress={() => router.push(l.path as any)}>
              {(state: any) => (
                <Text style={[Type.body, styles.link, { color: state.hovered ? colors.text : colors.textSecondary }]}>
                  {l.label}
                </Text>
              )}
            </Pressable>
          ))}
          <View style={styles.icons}>
            <IconButton icon="github" label="GitHub" size={34} onPress={() => openUrl(PROFILE.github)} />
            <IconButton icon="linkedin" label="LinkedIn" size={34} onPress={() => openUrl(PROFILE.linkedin)} />
            <IconButton icon="mail" label="Email" size={34} onPress={() => openUrl(`mailto:${PROFILE.email}`)} />
          </View>
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { borderTopWidth: 1, paddingVertical: 32, marginTop: 40 },
  inner: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 20 },
  right: { flexDirection: "row", alignItems: "center", gap: 20, flexWrap: "wrap" },
  link: { fontSize: 14 },
  icons: { flexDirection: "row", gap: 8 },
});
