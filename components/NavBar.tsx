import { Feather } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import React, { useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { PROFILE } from "../constants/content";
import { Layout } from "../constants/theme";
import { useTheme } from "./ThemeContext";
import { Button, IconButton, TRANSITION, Type, useLayout, webStyle } from "./ui";

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

export function NavBar() {
  const { colors, isDark, toggle } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const { isMobile, gutter } = useLayout();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path) || (path === "/projects" && pathname.startsWith("/project"));

  const go = (path: string) => {
    setMenuOpen(false);
    router.push(path as any);
  };

  return (
    <View
      style={[
        styles.nav,
        { backgroundColor: colors.navBg, borderBottomColor: colors.border },
        webStyle({ position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(14px)" }),
      ]}
    >
      <View style={[styles.row, { paddingHorizontal: gutter }]}>
        <Pressable onPress={() => go("/")} style={styles.brand} accessibilityRole="link">
          <View style={[styles.monogram, { borderColor: colors.accentBorder, backgroundColor: colors.accentSoft }]}>
            <Text style={[Type.mono, styles.monogramText, { color: colors.accent }]}>SB</Text>
          </View>
          {!isMobile && (
            <Text style={[Type.heading, styles.brandName, { color: colors.text }]}>{PROFILE.name}</Text>
          )}
        </Pressable>

        {!isMobile && (
          <View style={styles.links}>
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <Pressable
                  key={item.path}
                  onPress={() => go(item.path)}
                  accessibilityRole="link"
                  style={(state: any) => [
                    styles.link,
                    webStyle(TRANSITION),
                    { backgroundColor: active ? colors.surface : state.hovered ? colors.surface : "transparent" },
                    active && { borderColor: colors.border },
                  ]}
                >
                  {(state: any) => (
                    <Text
                      style={[
                        Type.body,
                        styles.linkText,
                        { color: active || state.hovered ? colors.text : colors.textSecondary },
                      ]}
                    >
                      {item.label}
                    </Text>
                  )}
                </Pressable>
              );
            })}
          </View>
        )}

        <View style={styles.right}>
          <IconButton icon={isDark ? "sun" : "moon"} onPress={toggle} label="Toggle colour theme" />
          {isMobile ? (
            <IconButton icon={menuOpen ? "x" : "menu"} onPress={() => setMenuOpen((v) => !v)} label="Menu" />
          ) : (
            <Button label="Let's talk" icon="arrow-right" onPress={() => go("/contact")} />
          )}
        </View>
      </View>

      {isMobile && menuOpen && (
        <View style={[styles.mobileMenu, { borderTopColor: colors.border }]}>
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <Pressable key={item.path} onPress={() => go(item.path)} style={[styles.mobileLink, { paddingHorizontal: gutter }]}>
                <Text style={[Type.heading, styles.mobileLinkText, { color: active ? colors.accent : colors.text }]}>
                  {item.label}
                </Text>
                <Feather name="arrow-right" size={18} color={active ? colors.accent : colors.textMuted} />
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    borderBottomWidth: 1,
    ...(Platform.OS !== "web" ? { paddingTop: 0 } : {}),
  },
  row: {
    maxWidth: Layout.maxWidth,
    width: "100%",
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 68,
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  monogram: {
    width: 34,
    height: 34,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  monogramText: { fontSize: 13, fontWeight: "600", letterSpacing: 0.5 },
  brandName: { fontSize: 16, letterSpacing: -0.2 },
  links: { flexDirection: "row", gap: 4 },
  link: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "transparent",
  },
  linkText: { fontSize: 14, fontWeight: "500" },
  right: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1, justifyContent: "flex-end" },
  mobileMenu: { borderTopWidth: 1, paddingVertical: 8 },
  mobileLink: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
  },
  mobileLinkText: { fontSize: 20 },
});
