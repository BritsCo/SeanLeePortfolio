import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Page } from "../components/Page";
import { ProjectCard } from "../components/ProjectCard";
import { useTheme } from "../components/ThemeContext";
import { Container, Eyebrow, Grid, Reveal, TRANSITION, Type, useLayout, webStyle } from "../components/ui";
import { CATEGORIES, PROJECTS } from "../constants/projects";

export default function Projects() {
  const { colors } = useTheme();
  const { isMobile } = useLayout();
  const [filter, setFilter] = useState<string>("All");

  const filters = ["All", ...CATEGORIES];
  const visible = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const count = (f: string) => (f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length);

  return (
    <Page title="Projects">
      <Container style={{ paddingTop: isMobile ? 48 : 88 }}>
        <Reveal style={{ gap: 18, maxWidth: 720 }}>
          <Eyebrow>Projects</Eyebrow>
          <Text style={[Type.display, styles.h1, { color: colors.text }, isMobile && { fontSize: 38, lineHeight: 44 }]}>
            {`Things I've designed, built and shipped.`}
          </Text>
          <Text style={[Type.body, styles.lead, { color: colors.textSecondary }]}>
            Production systems for government and enterprise clients, plus projects I build to go deeper into how
            software works.
          </Text>
        </Reveal>

        <View style={[styles.notice, { borderColor: colors.border, backgroundColor: colors.surface }]}>
          <View style={[styles.noticeIcon, { backgroundColor: colors.backgroundAlt, borderColor: colors.border }]}>
            <Feather name="lock" size={15} color={colors.textSecondary} />
          </View>
          <Text style={[Type.body, styles.noticeText, { color: colors.textSecondary }]}>
            <Text style={{ color: colors.text, fontWeight: "600" }}>About confidential work. </Text>
            Many of these apps were built for government entities and enterprise clients. Security policies,
            contracts and data-protection requirements mean I can't share their source code, so their case studies
            focus on the problem, the approach and what I built.
          </Text>
        </View>

        <View style={styles.filters}>
          {filters.map((f) => {
            const active = filter === f;
            return (
              <Pressable
                key={f}
                onPress={() => setFilter(f)}
                style={(state: any) => [
                  styles.filter,
                  webStyle(TRANSITION),
                  {
                    backgroundColor: active ? colors.text : state.hovered ? colors.surfaceHover : colors.surface,
                    borderColor: active ? colors.text : colors.border,
                  },
                ]}
              >
                <Text style={[Type.body, styles.filterText, { color: active ? colors.background : colors.textSecondary }]}>
                  {f}
                </Text>
                <Text style={[Type.mono, styles.filterCount, { color: active ? colors.background : colors.textMuted }]}>
                  {count(f)}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Grid columns={isMobile ? 1 : 2} gap={24}>
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </Grid>
      </Container>
    </Page>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 52, lineHeight: 58, letterSpacing: -1.6 },
  lead: { fontSize: 17, lineHeight: 28 },
  notice: {
    flexDirection: "row",
    gap: 14,
    padding: 18,
    borderWidth: 1,
    borderRadius: 14,
    marginTop: 40,
    alignItems: "flex-start",
  },
  noticeIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  noticeText: { flex: 1, fontSize: 14, lineHeight: 23 },
  filters: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 36, marginBottom: 28 },
  filter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  filterText: { fontSize: 13.5, fontWeight: "500" },
  filterCount: { fontSize: 11.5 },
});
