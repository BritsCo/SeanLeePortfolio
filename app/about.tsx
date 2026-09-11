import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Page } from "../components/Page";
import { useTheme } from "../components/ThemeContext";
import {
  Card,
  Container,
  Eyebrow,
  Grid,
  IconName,
  Reveal,
  SectionHeader,
  StatusDot,
  Tag,
  Type,
  useLayout,
} from "../components/ui";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILL_GROUPS,
  yearsExperience,
} from "../constants/content";

export default function About() {
  const { colors } = useTheme();
  const { isMobile, isDesktop } = useLayout();

  const facts: { icon: IconName; label: string; value: string }[] = [
    { icon: "map-pin", label: "Based in", value: "Klerksdorp, South Africa" },
    { icon: "briefcase", label: "Experience", value: `${yearsExperience()}+ years` },
    { icon: "target", label: "Focus", value: "Offline-first mobile, sync, GIS" },
    { icon: "code", label: "Currently", value: "Software Developer @ Skydroids" },
  ];

  const p = [Type.body, styles.para, { color: colors.textSecondary }];

  return (
    <Page title="About">
      <Container style={{ paddingTop: isMobile ? 48 : 88 }}>
        <Reveal style={[styles.intro, isDesktop && { flexDirection: "row", gap: 64 }]}>
          <View style={{ flex: isDesktop ? 1.4 : undefined, gap: 20 }}>
            <Eyebrow>About me</Eyebrow>
            <Text style={[Type.display, styles.h1, { color: colors.text }, isMobile && { fontSize: 38, lineHeight: 44 }]}>
              A developer who builds for the field, not just the office.
            </Text>
            <Text style={p}>
              {`I'm a software developer based in Klerksdorp, South Africa, with ${yearsExperience()} years of experience building mobile and web applications. Most of my work lives in the field: offline-first Android apps used by audit teams at thousands of government sites, where losing a record simply isn't acceptable.`}
            </Text>
            <Text style={p}>
              {`At Skydroids I've designed and shipped 20+ of these apps, including the synchronisation engines, local SQLite storage, GIS mapping and geofencing behind them, plus the Node.js, C# and Spring Boot APIs they report to.`}
            </Text>
            <Text style={p}>
              {`I like understanding things from first principles. That's why I wrote a database from scratch in Kotlin. Right now I'm also building React Native apps for dynamic form creation and data collection.`}
            </Text>
          </View>

          <Card style={{ flex: isDesktop ? 1 : undefined, alignSelf: "flex-start", width: isDesktop ? undefined : "100%", gap: 18 }}>
            {facts.map((f) => (
              <View key={f.label} style={styles.fact}>
                <View style={[styles.factIcon, { backgroundColor: colors.backgroundAlt, borderColor: colors.border }]}>
                  <Feather name={f.icon} size={15} color={colors.accent} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[Type.mono, { color: colors.textMuted, fontSize: 11, letterSpacing: 1 }]}>
                    {f.label.toUpperCase()}
                  </Text>
                  <Text style={[Type.body, { color: colors.text, fontSize: 14.5, fontWeight: "500", marginTop: 2 }]}>
                    {f.value}
                  </Text>
                </View>
              </View>
            ))}
            <View style={[styles.available, { borderTopColor: colors.border }]}>
              <StatusDot color={colors.success} />
              <Text style={[Type.body, { color: colors.text, fontSize: 14, fontWeight: "500" }]}>
                Open to new opportunities
              </Text>
            </View>
          </Card>
        </Reveal>
      </Container>

      {/* Experience */}
      <Container style={styles.section}>
        <SectionHeader eyebrow="Experience" title="Work history" />
        <View>
          {EXPERIENCE.map((e, i) => (
            <View key={e.company} style={styles.tlItem}>
              <View style={styles.tlRail}>
                <View
                  style={[
                    styles.tlDot,
                    { borderColor: e.current ? colors.accent : colors.borderStrong, backgroundColor: colors.background },
                  ]}
                >
                  {e.current && <View style={[styles.tlDotInner, { backgroundColor: colors.accent }]} />}
                </View>
                {i < EXPERIENCE.length - 1 && <View style={[styles.tlLine, { backgroundColor: colors.border }]} />}
              </View>

              <View style={{ flex: 1, paddingBottom: 48, gap: 8 }}>
                <Text style={[Type.mono, { color: colors.textMuted, fontSize: 12.5 }]}>
                  {e.period} · {e.location}
                </Text>
                <Text style={[Type.heading, { color: colors.text, fontSize: 22, letterSpacing: -0.4 }]}>{e.company}</Text>
                <Text style={[Type.body, { color: colors.accent, fontSize: 14.5, fontWeight: "600" }]}>{e.role}</Text>
                <Text style={[Type.body, { color: colors.textSecondary, fontSize: 15.5, lineHeight: 25, marginTop: 4 }]}>
                  {e.summary}
                </Text>
                <View style={{ gap: 10, marginTop: 8 }}>
                  {e.highlights.map((h) => (
                    <View key={h} style={styles.bullet}>
                      <Feather name="check" size={15} color={colors.accent} style={{ marginTop: 4 }} />
                      <Text style={[Type.body, { flex: 1, color: colors.textSecondary, fontSize: 15, lineHeight: 24 }]}>
                        {h}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          ))}
        </View>
      </Container>

      {/* Skills */}
      <Container style={styles.section}>
        <SectionHeader
          eyebrow="Toolbox"
          title="Technical skills"
          description="The languages, frameworks and platforms I use to ship production software."
        />
        <Grid columns={isMobile ? 1 : isDesktop ? 3 : 2} gap={16}>
          {SKILL_GROUPS.map((g) => (
            <Card key={g.label} style={{ flex: 1, gap: 16 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                <Feather name={g.icon as IconName} size={16} color={colors.accent} />
                <Text style={[Type.heading, { color: colors.text, fontSize: 16 }]}>{g.label}</Text>
              </View>
              <View style={styles.tags}>
                {g.items.map((item) => (
                  <Tag key={item} label={item} />
                ))}
              </View>
            </Card>
          ))}
        </Grid>
      </Container>

      {/* Education & learning */}
      <Container style={styles.section}>
        <SectionHeader eyebrow="Learning" title="Education & certifications" />
        <View style={[{ gap: 16 }, isDesktop && { flexDirection: "row" }]}>
          <Card style={{ flex: isDesktop ? 1 : undefined, gap: 10, alignSelf: "flex-start", width: isDesktop ? undefined : "100%" }}>
            <Feather name="book-open" size={20} color={colors.accent} />
            <Text style={[Type.heading, { color: colors.text, fontSize: 19, marginTop: 6 }]}>{EDUCATION.title}</Text>
            <Text style={[Type.body, { color: colors.accent, fontSize: 14.5, fontWeight: "600" }]}>{EDUCATION.focus}</Text>
            <Text style={[Type.mono, { color: colors.textMuted, fontSize: 12.5 }]}>
              {EDUCATION.school} · {EDUCATION.period}
            </Text>
          </Card>
          <Card style={{ flex: isDesktop ? 1.6 : undefined, gap: 4 }}>
            {CERTIFICATIONS.map((c, i) => (
              <View
                key={c}
                style={[styles.cert, i > 0 && { borderTopWidth: 1, borderTopColor: colors.border }]}
              >
                <Feather name="award" size={15} color={colors.textMuted} style={{ marginTop: 3 }} />
                <Text style={[Type.body, { flex: 1, color: colors.textSecondary, fontSize: 14.5, lineHeight: 22 }]}>
                  {c}
                </Text>
              </View>
            ))}
          </Card>
        </View>
      </Container>
    </Page>
  );
}

const styles = StyleSheet.create({
  intro: { gap: 40 },
  h1: { fontSize: 52, lineHeight: 58, letterSpacing: -1.6 },
  para: { fontSize: 17, lineHeight: 29 },
  fact: { flexDirection: "row", alignItems: "center", gap: 14 },
  factIcon: {
    width: 36,
    height: 36,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  available: { flexDirection: "row", alignItems: "center", gap: 10, borderTopWidth: 1, paddingTop: 18 },
  section: { marginTop: 110 },
  tlItem: { flexDirection: "row", gap: 24 },
  tlRail: { alignItems: "center", width: 18 },
  tlDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  tlDotInner: { width: 8, height: 8, borderRadius: 4 },
  tlLine: { width: 2, flex: 1, marginTop: 6 },
  bullet: { flexDirection: "row", gap: 12 },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  cert: { flexDirection: "row", gap: 12, paddingVertical: 12 },
});
