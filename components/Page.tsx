import Head from "expo-router/head";
import React from "react";
import { ScrollView, View } from "react-native";
import { Footer } from "./Footer";
import { NavBar } from "./NavBar";
import { useTheme } from "./ThemeContext";

export function Page({ title, children }: { title?: string; children: React.ReactNode }) {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Head>
        <title>{title ? `${title} · Sean-Lee Brits` : "Sean-Lee Brits — Software Developer"}</title>
      </Head>
      <NavBar />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {children}
        <Footer />
      </ScrollView>
    </View>
  );
}
