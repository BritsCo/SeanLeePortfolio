import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { CodeCard } from "../components/CodeCard";
import { Page } from "../components/Page";
import { ProjectCard } from "../components/ProjectCard";
import { useTheme } from "../components/ThemeContext";
import {
  Button,
  Card,
  Container,
  Eyebrow,
  Grid,
  IconButton,
  IconName,
  Reveal,
  SectionHeader,
  StatusDot,
  Type,
  openUrl,
  useLayout,
  webStyle,
} from "../components/ui";
import { CAPABILITIES, EXPERIENCE, PROFILE, STATS } from "../constants/content";
import { PROJECTS } from "../constants/projects";

export default function Home() {
  const { colors } = useTheme();
  const router = useRouter();
  const { isMobile, isDesktop } = useLayout();
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <Page>
      {/* ── Hero ─────────────────────────────────────────── */}
      <View style={styles.heroWrap}>
        <View
          style={[styles.glow, { backgroundColor: colors.accentGlow }, webStyle({ filter: "blur(120px)" })]}
          pointerEvents="none"
        />
        <Container style={[styles.hero, isDesktop ? styles.heroRow : null, { paddingTop: isMobile ? 48 : 96 }]}>
          <Reveal style={{ flex: isDesktop ? 1.1 : undefined, gap: 26 }}>
            <View style={[styles.pill, { borderColor: colors.border, backgroundColor: colors.surface }]}>
              <StatusDot color={colors.success} />
              <Text style={[Type.body, styles.pillText, { color: colors.textSecondary }]}>
                Open to new opportunities
              </Text>
            </View>

            <View style={{ gap: 16 }}>
              <Eyebrow>{`${PROFILE.name} — ${PROFILE.role}`}</Eyebrow>
              <Text
                style={[
                  Type.display,
                  styles.h1,
                  { color: colors.text },
                  isMobile && { fontSize: 40, lineHeight: 46, letterSpacing: -1.2 },
                ]}
              >
                I build software that keeps working{" "}
                <Text style={{ color: colors.accent }}>when the signal drops.</Text>
              </Text>
              <Text style={[Type.body, styles.lead, { color: colors.textSecondary }]}>
                Offline-first mobile apps, sync engines and GIS tooling, shipped to field teams auditing{" "}
                <Text style={{ color: colors.text, fontWeight: "600" }}>2,000+ government sites</Text> and{" "}
                <Text style={{ color: colors.text, fontWeight: "600" }}>4,000+ schemes</Text> across South Africa.
              </Text>
            </View>

            <View style={styles.ctaRow}>
              <Button label="View my work" icon="arrow-right" size="lg" onPress={() => router.push("/projects")} />
              <Button label="Get in touch" variant="secondary" size="lg" onPress={() => router.push("/contact")} />
            </View>

            <View style={styles.socialRow}>
              <IconButton icon="github" label="GitHub" onPress={() => openUrl(PROFILE.github)} />
              <IconButton icon="linkedin" label="LinkedIn" onPress={() => openUrl(PROFILE.linkedin)} />
              <IconButton icon="mail" label="Email" onPress={() => openUrl(`mailto:${PROFILE.email}`)} />
              <View style={styles.location}>
                <Feather name="map-pin" size={14} color={colors.textMuted} />
                <Text style={[Type.body, { color: colors.textMuted, fontSize: 13.5 }]}>
                  Klerksdorp, South Africa
                </Text>
              </View>
            </View>
          </Reveal>

          <Reveal delay={200} style={{ flex: isDesktop ? 1 : undefined, marginTop: isDesktop ? 0 : 20 }}>
            <CodeCard />
          </Reveal>
        </Container>
      </View>

      {/* ── Stats ────────────────────────────────────────── */}
      <Container style={{ marginTop: isMobile ? 56 : 96 }}>
        <Reveal delay={300}>
          <View style={[styles.stats, { borderColor: colors.border, backgroundColor: colors.surface }]}>
            {STATS.map((s, i) => (
              <View
                key={s.label}
                style={[
                  styles.stat,
                  { width: isMobile ? "50%" : "25%", borderColor: colors.border },
                  !isMobile && i > 0 && { borderLeftWidth: 1 },
                  isMobile && i % 2 === 1 && { borderLeftWidth: 1 },
                  isMobile && i > 1 && { borderTopWidth: 1 },
                ]}
              >
                <Text style={[Type.display, styles.statValue, { color: colors.text }, isMobile && { fontSize: 30 }]}>
                  {s.value}
                </Text>
                <Text style={[Type.body, styles.statLabel, { color: colors.textSecondary }]}>{s.label}</Text>
              </View>
            ))}
          </View>
        </Reveal>
      </Container>

      {/* ── Selected work ────────────────────────────────── */}
      <Container style={styles.section}>
        <SectionHeader
          eyebrow="01 · Selected work"
          title="Production systems, not just side projects."
          description="Most of my work runs in the field for government and enterprise clients. Source code is confidential, so each case study explains the problem, the approach and what I built."
          action={<Button label="All projects" variant="secondary" icon="arrow-right" onPress={() => router.push("/projects")} />}
        />
        <Grid columns={isMobile ? 1 : 2} gap={24}>
          {featured.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </Grid>
      </Container>

      {/* ── Capabilities ─────────────────────────────────── */}
      <Container style={styles.section}>
        <SectionHeader
          eyebrow="02 · What I do"
          title="End-to-end, from the device to the database."
          description="I work across the whole stack of a field data system: the app in someone's hand, the data layer underneath it, and the APIs it reports to."
        />
        <Grid columns={isMobile ? 1 : isDesktop ? 4 : 2} gap={16}>
          {CAPABILITIES.map((c) => (
            <Card key={c.title} style={{ flex: 1, gap: 14 }}>
              <View style={[styles.capIcon, { backgroundColor: colors.accentSoft, borderColor: colors.accentBorder }]}>
                <Feather name={c.icon as IconName} size={18} color={colors.accent} />
              </View>
              <Text style={[Type.heading, styles.capTitle, { color: colors.text }]}>{c.title}</Text>
              <Text style={[Type.body, styles.capText, { color: colors.textSecondary }]}>{c.text}</Text>
              <Text style={[Type.mono, styles.capStack, { color: colors.textMuted, borderTopColor: colors.border }]}>
                {c.stack}
              </Text>
            </Card>
          ))}
        </Grid>
      </Container>

      {/* ── Experience ───────────────────────────────────── */}
      <Container style={styles.section}>
        <SectionHeader
          eyebrow="03 · Experience"
          title="Where I've been shipping."
          action={<Button label="Full background" variant="secondary" icon="arrow-right" onPress={() => router.push("/about")} />}
        />
        <View style={{ gap: 12 }}>
          {EXPERIENCE.map((e) => (
            <View
              key={e.company}
              style={[
                styles.expRow,
                { borderColor: colors.border, backgroundColor: colors.surface },
                isMobile && { flexDirection: "column", gap: 10 },
              ]}
            >
              <View style={{ width: isMobile ? undefined : 200, gap: 6 }}>
                <Text style={[Type.mono, { color: colors.textMuted, fontSize: 12.5 }]}>{e.period}</Text>
                {e.current && (
                  <View style={[styles.currentBadge, { backgroundColor: colors.accentSoft }]}>
                    <Text style={[Type.mono, { color: colors.accent, fontSize: 11 }]}>CURRENT</Text>
                  </View>
                )}
              </View>
              <View style={{ flex: isMobile ? undefined : 1, gap: 6 }}>
                <Text style={[Type.heading, { color: colors.text, fontSize: 19 }]}>
                  {e.role} <Text style={{ color: colors.textMuted }}>@</Text> {e.company}
                </Text>
                <Text style={[Type.body, { color: colors.textSecondary, fontSize: 15, lineHeight: 24 }]}>
                  {e.summary}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </Container>

      {/* ── CTA ──────────────────────────────────────────── */}
      <Container style={styles.section}>
        <View
          style={[
            styles.cta,
            { borderColor: colors.accentBorder, backgroundColor: colors.accentSoft },
            isMobile && { padding: 28 },
          ]}
        >
          <View style={{ gap: 12, flex: isMobile ? undefined : 1 }}>
            <Text style={[Type.display, styles.ctaTitle, { color: colors.text }, isMobile && { fontSize: 28, lineHeight: 34 }]}>
              Building something that has to work in the real world?
            </Text>
            <Text style={[Type.body, { color: colors.textSecondary, fontSize: 16, lineHeight: 26 }]}>
              {`I'm open to full-time roles, contracts and freelance projects. Let's talk.`}
            </Text>
          </View>
          <View style={styles.ctaRow}>
            <Button label="Email me" iconLeft="mail" size="lg" onPress={() => openUrl(`mailto:${PROFILE.email}`)} />
            <Button label="LinkedIn" iconLeft="linkedin" variant="secondary" size="lg" onPress={() => openUrl(PROFILE.linkedin)} />
          </View>
        </View>
      </Container>
    </Page>
  );
}

const styles = StyleSheet.create({
  heroWrap: { position: "relative", overflow: "hidden" },
  glow: {
    position: "absolute",
    width: 560,
    height: 560,
    borderRadius: 999,
    top: -220,
    right: -120,
    opacity: 0.9,
  },
  hero: { gap: 40 },
  heroRow: { flexDirection: "row", alignItems: "center", gap: 64 },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  pillText: { fontSize: 13, fontWeight: "500" },
  h1: { fontSize: 60, lineHeight: 64, letterSpacing: -2 },
  lead: { fontSize: 18, lineHeight: 30, maxWidth: 560 },
  ctaRow: { flexDirection: "row", gap: 12, flexWrap: "wrap" },
  socialRow: { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" },
  location: { flexDirection: "row", alignItems: "center", gap: 6, marginLeft: 8 },
  stats: { flexDirection: "row", flexWrap: "wrap", borderWidth: 1, borderRadius: 18, overflow: "hidden" },
  stat: { padding: 28, gap: 6 },
  statValue: { fontSize: 40, letterSpacing: -1.2 },
  statLabel: { fontSize: 13.5, lineHeight: 20 },
  section: { marginTop: 120 },
  capIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  capTitle: { fontSize: 18, letterSpacing: -0.3 },
  capText: { fontSize: 14.5, lineHeight: 23, flex: 1 },
  capStack: { fontSize: 11.5, paddingTop: 14, borderTopWidth: 1 },
  expRow: { flexDirection: "row", padding: 24, borderRadius: 16, borderWidth: 1, gap: 24 },
  currentBadge: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  cta: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 48,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 28,
  },
  ctaTitle: { fontSize: 36, lineHeight: 42, letterSpacing: -1, maxWidth: 560 },
});
