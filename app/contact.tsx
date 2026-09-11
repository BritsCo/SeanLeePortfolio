import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Page } from "../components/Page";
import { useTheme } from "../components/ThemeContext";
import {
  Button,
  Container,
  Eyebrow,
  Grid,
  IconName,
  Reveal,
  StatusDot,
  TRANSITION,
  Type,
  copyToClipboard,
  openUrl,
  useLayout,
  webStyle,
} from "../components/ui";
import { PROFILE } from "../constants/content";

const CHANNELS: { icon: IconName; label: string; value: string; url?: string; copy?: string }[] = [
  { icon: "linkedin", label: "LinkedIn", value: PROFILE.linkedinHandle, url: PROFILE.linkedin },
  { icon: "github", label: "GitHub", value: PROFILE.githubHandle, url: PROFILE.github },
  { icon: "phone", label: "Phone", value: PROFILE.phone, url: `tel:${PROFILE.phoneIntl}`, copy: PROFILE.phone },
  { icon: "map-pin", label: "Location", value: "Klerksdorp, South Africa" },
];

export default function Contact() {
  const { colors } = useTheme();
  const { isMobile } = useLayout();
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (key: string, text: string) => {
    if (await copyToClipboard(text)) {
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    }
  };

  return (
    <Page title="Contact">
      <Container style={{ paddingTop: isMobile ? 48 : 88, maxWidth: 880 }}>
        <Reveal style={{ gap: 18 }}>
          <Eyebrow>Contact</Eyebrow>
          <Text style={[Type.display, styles.h1, { color: colors.text }, isMobile && { fontSize: 40, lineHeight: 46 }]}>
            {`Let's build something that works.`}
          </Text>
          <Text style={[Type.body, styles.lead, { color: colors.textSecondary }]}>
            {`I'm open to full-time roles, contract work and freelance projects. Whether it's a mobile app that has to work offline, a web platform or an API, I'd like to hear about it.`}
          </Text>
          <View style={[styles.pill, { borderColor: colors.border, backgroundColor: colors.surface }]}>
            <StatusDot color={colors.success} />
            <Text style={[Type.body, { color: colors.textSecondary, fontSize: 13, fontWeight: "500" }]}>
              Available for new opportunities
            </Text>
          </View>
        </Reveal>

        {/* Primary: email */}
        <Reveal delay={150}>
          <View
            style={[
              styles.emailCard,
              { borderColor: colors.accentBorder, backgroundColor: colors.accentSoft },
              isMobile && { padding: 24 },
            ]}
          >
            <View style={{ gap: 8, flexShrink: 1 }}>
              <Text style={[Type.mono, { color: colors.accent, fontSize: 12, letterSpacing: 1.2 }]}>
                BEST WAY TO REACH ME
              </Text>
              <Text
                style={[Type.display, { color: colors.text, fontSize: isMobile ? 22 : 32, letterSpacing: -0.8 }]}
                selectable
              >
                {PROFILE.email}
              </Text>
            </View>
            <View style={styles.row}>
              <Button label="Send an email" iconLeft="mail" size="lg" onPress={() => openUrl(`mailto:${PROFILE.email}`)} />
              <Button
                label={copied === "email" ? "Copied" : "Copy"}
                iconLeft={copied === "email" ? "check" : "copy"}
                variant="secondary"
                size="lg"
                onPress={() => copy("email", PROFILE.email)}
              />
            </View>
          </View>
        </Reveal>

        <View style={{ marginTop: 16 }}>
          <Grid columns={isMobile ? 1 : 2} gap={16}>
            {CHANNELS.map((c) => (
              <Pressable
                key={c.label}
                disabled={!c.url}
                onPress={() => c.url && openUrl(c.url)}
                style={(state: any) => [
                  styles.channel,
                  webStyle(TRANSITION),
                  {
                    backgroundColor: state.hovered ? colors.surfaceHover : colors.surface,
                    borderColor: state.hovered ? colors.borderStrong : colors.border,
                  },
                  !c.url && webStyle({ cursor: "default" }),
                ]}
              >
                {(state: any) => (
                  <>
                    <View style={[styles.channelIcon, { backgroundColor: colors.backgroundAlt, borderColor: colors.border }]}>
                      <Feather name={c.icon} size={17} color={colors.accent} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[Type.mono, { color: colors.textMuted, fontSize: 11, letterSpacing: 1 }]}>
                        {c.label.toUpperCase()}
                      </Text>
                      <Text style={[Type.body, { color: colors.text, fontSize: 15, fontWeight: "500", marginTop: 3 }]}>
                        {copied === c.label ? "Copied to clipboard" : c.value}
                      </Text>
                    </View>
                    {c.copy ? (
                      <Pressable
                        onPress={(e) => {
                          e.stopPropagation();
                          copy(c.label, c.copy!);
                        }}
                        accessibilityLabel={`Copy ${c.label}`}
                        hitSlop={8}
                      >
                        <Feather name={copied === c.label ? "check" : "copy"} size={16} color={colors.textSecondary} />
                      </Pressable>
                    ) : c.url ? (
                      <Feather name="arrow-up-right" size={17} color={state.hovered ? colors.accent : colors.textMuted} />
                    ) : null}
                  </>
                )}
              </Pressable>
            ))}
          </Grid>
        </View>
      </Container>
    </Page>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 56, lineHeight: 62, letterSpacing: -1.8 },
  lead: { fontSize: 17, lineHeight: 28, maxWidth: 640 },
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
  emailCard: {
    marginTop: 48,
    padding: 36,
    borderWidth: 1,
    borderRadius: 20,
    gap: 24,
  },
  row: { flexDirection: "row", gap: 10, flexWrap: "wrap" },
  channel: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
  },
  channelIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
