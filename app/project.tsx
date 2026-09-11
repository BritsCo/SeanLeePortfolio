import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BrowserFrame, PhoneGallery } from "../components/Gallery";
import { Page } from "../components/Page";
import { ProjectCover } from "../components/ProjectCard";
import { useTheme } from "../components/ThemeContext";
import {
  Button,
  Card,
  Container,
  Eyebrow,
  Reveal,
  TRANSITION,
  Tag,
  Type,
  openUrl,
  useLayout,
  webStyle,
} from "../components/ui";
import { LEGACY_IDS, PROJECTS, getProject } from "../constants/projects";

export default function ProjectDetail() {
  const { colors } = useTheme();
  const router = useRouter();
  const { isMobile, isDesktop } = useLayout();
  const params = useLocalSearchParams<{ id?: string; title?: string }>();
  const project = getProject(params.id ?? (params.title ? LEGACY_IDS[params.title] : undefined));

  if (!project) {
    return (
      <Page title="Project not found">
        <Container style={{ paddingVertical: 140, alignItems: "center", gap: 20 }}>
          <Text style={[Type.display, { color: colors.text, fontSize: 32 }]}>Project not found</Text>
          <Button label="Back to projects" iconLeft="arrow-left" variant="secondary" onPress={() => router.push("/projects")} />
        </Container>
      </Page>
    );
  }

  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const h2 = [Type.heading, styles.h2, { color: colors.text }];
  const para = [Type.body, styles.para, { color: colors.textSecondary }];

  return (
    <Page title={project.title}>
      <Container style={{ paddingTop: isMobile ? 32 : 56 }}>
        <Pressable onPress={() => router.push("/projects")} style={styles.back}>
          {(state: any) => (
            <>
              <Feather name="arrow-left" size={15} color={state.hovered ? colors.text : colors.textSecondary} />
              <Text style={[Type.body, { color: state.hovered ? colors.text : colors.textSecondary, fontSize: 14 }]}>
                All projects
              </Text>
            </>
          )}
        </Pressable>

        {/* Header */}
        <Reveal style={{ gap: 18, marginTop: 32 }}>
          <View style={styles.eyebrowRow}>
            <Eyebrow>{project.category}</Eyebrow>
            <Text style={[Type.mono, { color: colors.textMuted, fontSize: 12 }]}>/</Text>
            <Eyebrow color={colors.textMuted}>{project.status}</Eyebrow>
          </View>
          <Text style={[Type.display, styles.h1, { color: colors.text }, isMobile && { fontSize: 40, lineHeight: 46 }]}>
            {project.title}
          </Text>
          <Text style={[Type.body, styles.tagline, { color: colors.textSecondary }, isMobile && { fontSize: 18, lineHeight: 28 }]}>
            {project.tagline}
          </Text>

          <View style={styles.actions}>
            {project.links?.map((l) => (
              <Button
                key={l.url}
                label={l.label}
                iconLeft={l.kind === "github" ? "github" : undefined}
                icon="arrow-up-right"
                variant={l.kind === "live" ? "primary" : "secondary"}
                onPress={() => openUrl(l.url)}
              />
            ))}
            {project.confidential && (
              <View style={[styles.confidential, { borderColor: colors.border, backgroundColor: colors.surface }]}>
                <Feather name="lock" size={13} color={colors.textSecondary} />
                <Text style={[Type.body, { color: colors.textSecondary, fontSize: 13.5 }]}>
                  Confidential client work · source not public
                </Text>
              </View>
            )}
          </View>
        </Reveal>

        {/* Key facts */}
        <View style={[styles.facts, { borderColor: colors.border }]}>
          {[
            ...(project.metrics ?? []).map((m) => ({ label: m.label, value: m.value, big: true })),
            { label: "Role", value: project.role, big: false },
            { label: "Platform", value: project.platform, big: false },
            ...(project.organisation ? [{ label: "For", value: project.organisation, big: false }] : []),
          ].map((f) => (
            <View key={f.label} style={[styles.fact, { minWidth: isMobile ? "45%" : 160 }]}>
              <Text style={[Type.mono, { color: colors.textMuted, fontSize: 11, letterSpacing: 1 }]}>
                {f.label.toUpperCase()}
              </Text>
              <Text
                style={[
                  f.big ? Type.display : Type.body,
                  { color: colors.text, fontSize: f.big ? 28 : 15, fontWeight: f.big ? "700" : "500", letterSpacing: f.big ? -0.8 : 0 },
                ]}
              >
                {f.value}
              </Text>
            </View>
          ))}
        </View>
      </Container>

      {/* Visuals */}
      <Container style={{ marginTop: 48 }}>
        {project.screenshots?.length ? (
          <View style={[styles.galleryWrap, { backgroundColor: colors.backgroundAlt, borderColor: colors.border }, isMobile && { padding: 16 }]}>
            <PhoneGallery images={project.screenshots} />
          </View>
        ) : project.cover && project.coverFit !== "contain" ? (
          <BrowserFrame image={project.cover} url={project.links?.find((l) => l.kind === "live")?.url} />
        ) : project.cover ? (
          <View style={{ borderRadius: 18, overflow: "hidden", borderWidth: 1, borderColor: colors.border }}>
            <ProjectCover project={project} height={isMobile ? 280 : 420} />
          </View>
        ) : null}
      </Container>

      {/* Body */}
      <Container style={[styles.body, isDesktop && { flexDirection: "row", gap: 64 }]}>
        <View style={{ flex: isDesktop ? 1 : undefined, gap: 48 }}>
          <View style={styles.block}>
            <Text style={h2}>Overview</Text>
            {project.overview.map((o) => (
              <Text key={o} style={para}>
                {o}
              </Text>
            ))}
          </View>

          {project.challenge && (
            <View style={styles.block}>
              <Text style={h2}>The challenge</Text>
              <Text style={para}>{project.challenge}</Text>
            </View>
          )}

          <View style={styles.block}>
            <Text style={h2}>What I built</Text>
            <View style={{ gap: 12, marginTop: 4 }}>
              {project.built.map((b) => (
                <View key={b} style={styles.bullet}>
                  <View style={[styles.check, { backgroundColor: colors.accentSoft }]}>
                    <Feather name="check" size={12} color={colors.accent} />
                  </View>
                  <Text style={[Type.body, { flex: 1, color: colors.textSecondary, fontSize: 16, lineHeight: 26 }]}>{b}</Text>
                </View>
              ))}
            </View>
          </View>

          {project.note && (
            <View style={[styles.note, { borderLeftColor: colors.accent, backgroundColor: colors.surface }]}>
              <Feather name="info" size={15} color={colors.accent} style={{ marginTop: 3 }} />
              <Text style={[Type.body, { flex: 1, color: colors.textSecondary, fontSize: 14.5, lineHeight: 23 }]}>
                {project.note}
              </Text>
            </View>
          )}
        </View>

        <View style={{ width: isDesktop ? 320 : "100%" }}>
          <Card style={[{ gap: 16 }, webStyle({ position: "sticky", top: 96 })]}>
            <Text style={[Type.mono, { color: colors.textMuted, fontSize: 11, letterSpacing: 1 }]}>TECH STACK</Text>
            <View style={styles.tags}>
              {project.stack.map((t) => (
                <Tag key={t} label={t} accent />
              ))}
            </View>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <Text style={[Type.body, { color: colors.textSecondary, fontSize: 14, lineHeight: 22 }]}>
              Want to know more about how this was built?
            </Text>
            <Button label="Ask me about it" variant="secondary" icon="arrow-right" onPress={() => router.push("/contact")} />
          </Card>
        </View>
      </Container>

      {/* Next project */}
      <Container style={{ marginTop: 96 }}>
        <Pressable
          onPress={() => router.push(`/project?id=${next.id}` as any)}
          style={(state: any) => [
            styles.next,
            webStyle(TRANSITION),
            { borderColor: state.hovered ? colors.accentBorder : colors.border, backgroundColor: colors.surface },
          ]}
        >
          {(state: any) => (
            <>
              <View style={{ flex: 1, gap: 8 }}>
                <Text style={[Type.mono, { color: colors.textMuted, fontSize: 12, letterSpacing: 1 }]}>NEXT PROJECT</Text>
                <Text style={[Type.display, { color: colors.text, fontSize: isMobile ? 26 : 34, letterSpacing: -1 }]}>
                  {next.title}
                </Text>
                <Text style={[Type.body, { color: colors.textSecondary, fontSize: 15 }]}>{next.tagline}</Text>
              </View>
              <View style={[webStyle(TRANSITION), { transform: [{ translateX: state.hovered ? 6 : 0 }] }]}>
                <Feather name="arrow-right" size={28} color={state.hovered ? colors.accent : colors.textSecondary} />
              </View>
            </>
          )}
        </Pressable>
      </Container>
    </Page>
  );
}

const styles = StyleSheet.create({
  back: { flexDirection: "row", alignItems: "center", gap: 8, alignSelf: "flex-start" },
  eyebrowRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  h1: { fontSize: 64, lineHeight: 68, letterSpacing: -2 },
  tagline: { fontSize: 22, lineHeight: 32, maxWidth: 720 },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: 10, alignItems: "center", marginTop: 6 },
  confidential: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  facts: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 28,
    marginTop: 40,
    paddingVertical: 28,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  fact: { gap: 6 },
  galleryWrap: { borderRadius: 20, borderWidth: 1, padding: 28 },
  body: { marginTop: 72, gap: 48 },
  block: { gap: 14 },
  h2: { fontSize: 26, letterSpacing: -0.6 },
  para: { fontSize: 17, lineHeight: 29 },
  bullet: { flexDirection: "row", gap: 14 },
  check: { width: 22, height: 22, borderRadius: 11, alignItems: "center", justifyContent: "center", marginTop: 2 },
  note: { flexDirection: "row", gap: 12, padding: 18, borderLeftWidth: 3, borderRadius: 10 },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  divider: { height: 1 },
  next: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    padding: 32,
    borderRadius: 20,
    borderWidth: 1,
  },
});
