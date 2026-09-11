import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Project } from "../constants/projects";
import { useTheme } from "./ThemeContext";
import { TRANSITION, Tag, Type, webStyle } from "./ui";

export function ProjectCover({ project, height = 240 }: { project: Project; height?: number }) {
  const { colors } = useTheme();
  const shots = project.screenshots?.slice(0, 3) ?? [];

  if (shots.length) {
    const phoneW = height * 0.46;
    return (
      <View style={[styles.cover, { height, backgroundColor: colors.backgroundAlt }]}>
        <View style={[styles.coverGlow, { backgroundColor: colors.accentGlow }, webStyle({ filter: "blur(50px)" })]} />
        <View style={styles.phones}>
          {shots.map((src, i) => {
            const offset = i === 1 ? 0 : 28;
            return (
              <View
                key={i}
                style={[
                  styles.phone,
                  {
                    width: phoneW,
                    height: phoneW * (2400 / 1080),
                    marginTop: offset,
                    borderColor: colors.phoneFrame,
                    zIndex: i === 1 ? 2 : 1,
                    marginHorizontal: -phoneW * 0.08,
                  },
                  webStyle({ boxShadow: "0 18px 40px -12px rgba(0,0,0,0.45)" }),
                ]}
              >
                <Image source={src} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="top" />
              </View>
            );
          })}
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.cover, { height, backgroundColor: project.coverBg ?? colors.backgroundAlt }]}>
      {project.cover && (
        <Image
          source={project.cover}
          style={StyleSheet.absoluteFill}
          contentFit={project.coverFit ?? "cover"}
          contentPosition="top"
        />
      )}
    </View>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(`/project?id=${project.id}` as any)}
      accessibilityRole="link"
      accessibilityLabel={`${project.title} case study`}
      style={(state: any) => [
        styles.card,
        webStyle(TRANSITION),
        {
          backgroundColor: colors.surface,
          borderColor: state.hovered ? colors.accentBorder : colors.border,
          transform: [{ translateY: state.hovered ? -4 : 0 }],
        },
        state.hovered && webStyle({ boxShadow: `0 24px 60px -30px ${colors.accentGlow}` }),
      ]}
    >
      {(state: any) => (
        <>
          <View style={[styles.coverWrap, { borderBottomColor: colors.border }]}>
            <ProjectCover project={project} />
          </View>

          <View style={styles.body}>
            <View style={styles.metaRow}>
              <Text style={[Type.mono, styles.category, { color: colors.accent }]}>
                {project.category.toUpperCase()}
              </Text>
              <View style={styles.metaRight}>
                {project.confidential && <Feather name="lock" size={12} color={colors.textMuted} />}
                <Text style={[Type.mono, styles.status, { color: colors.textMuted }]}>{project.status}</Text>
              </View>
            </View>

            <Text style={[Type.heading, styles.title, { color: colors.text }]}>{project.title}</Text>
            <Text style={[Type.body, styles.summary, { color: colors.textSecondary }]} numberOfLines={3}>
              {project.summary}
            </Text>

            {project.metrics?.length ? (
              <View style={styles.metrics}>
                {project.metrics.slice(0, 2).map((m) => (
                  <View key={m.label}>
                    <Text style={[Type.display, styles.metricValue, { color: colors.text }]}>{m.value}</Text>
                    <Text style={[Type.body, styles.metricLabel, { color: colors.textMuted }]}>{m.label}</Text>
                  </View>
                ))}
              </View>
            ) : null}

            <View style={styles.tags}>
              {project.stack.slice(0, 4).map((t) => (
                <Tag key={t} label={t} />
              ))}
              {project.stack.length > 4 && <Tag label={`+${project.stack.length - 4}`} />}
            </View>

            <View style={[styles.footer, { borderTopColor: colors.border }]}>
              <Text style={[Type.body, styles.cta, { color: state.hovered ? colors.accent : colors.text }]}>
                Read case study
              </Text>
              <View style={[webStyle(TRANSITION), { transform: [{ translateX: state.hovered ? 4 : 0 }] }]}>
                <Feather name="arrow-right" size={16} color={state.hovered ? colors.accent : colors.textSecondary} />
              </View>
            </View>
          </View>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1,
    overflow: "hidden",
  },
  coverWrap: { borderBottomWidth: 1 },
  cover: {
    width: "100%",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  coverGlow: {
    position: "absolute",
    width: "60%",
    height: "70%",
    top: "25%",
    borderRadius: 999,
  },
  phones: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "center",
    paddingTop: 28,
  },
  phone: {
    borderRadius: 16,
    borderWidth: 4,
    overflow: "hidden",
    backgroundColor: "#000",
  },
  body: { padding: 24, gap: 10, flex: 1 },
  metaRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  metaRight: { flexDirection: "row", alignItems: "center", gap: 6 },
  category: { fontSize: 11.5, letterSpacing: 1.2 },
  status: { fontSize: 11.5 },
  title: { fontSize: 22, letterSpacing: -0.4, marginTop: 2 },
  summary: { fontSize: 14.5, lineHeight: 23 },
  metrics: { flexDirection: "row", gap: 28, marginTop: 6 },
  metricValue: { fontSize: 22, letterSpacing: -0.5 },
  metricLabel: { fontSize: 12, marginTop: 1 },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 6 },
  footer: {
    marginTop: "auto",
    paddingTop: 16,
    borderTopWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cta: { fontSize: 14, fontWeight: "600" },
});
