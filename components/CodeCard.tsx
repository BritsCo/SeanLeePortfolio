import { Feather } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "./ThemeContext";
import { StatusDot, Type, webStyle } from "./ui";

// The card is always dark so the syntax colours read the same in both themes.
const C = {
  bg: "#0B0F16",
  bar: "#10151E",
  border: "rgba(255,255,255,0.09)",
  plain: "#D6DAE1",
  kw: "#C792EA",
  fn: "#82AAFF",
  str: "#C3E88D",
  type: "#FFCB6B",
  cmt: "#5F6B7A",
  num: "#F78C6C",
  gutter: "#3A4452",
};

type Seg = [string, keyof typeof C];

const LINES: Seg[][] = [
  [["// the device is the source of truth", "cmt"]],
  [["async function ", "kw"], ["saveAudit", "fn"], ["(record: ", "plain"], ["Audit", "type"], [") {", "plain"]],
  [["  await ", "kw"], ["db.", "plain"], ["insert", "fn"], ["(", "plain"], ['"audits"', "str"], [", record);", "plain"]],
  [["  await ", "kw"], ["outbox.", "plain"], ["enqueue", "fn"], ["(record.id);", "plain"]],
  [["", "plain"]],
  [["  if ", "kw"], ["(", "plain"], ["await ", "kw"], ["network.", "plain"], ["isReachable", "fn"], ["()) {", "plain"]],
  [["    await ", "kw"], ["sync.", "plain"], ["flush", "fn"], ["({ retries: ", "plain"], ["3", "num"], [" });", "plain"]],
  [["  }", "plain"]],
  [["}", "plain"]],
];

export function CodeCard() {
  const { colors } = useTheme();
  const [online, setOnline] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setOnline((v) => !v), 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <View style={[styles.card, webStyle({ boxShadow: `0 30px 80px -30px ${colors.accentGlow}, 0 20px 40px -20px rgba(0,0,0,0.5)` })]}>
      <View style={styles.bar}>
        <View style={styles.dots}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
            <View key={c} style={[styles.dot, { backgroundColor: c }]} />
          ))}
        </View>
        <Text style={[Type.mono, styles.filename]}>sync/saveAudit.ts</Text>
        <View style={{ width: 44 }} />
      </View>

      <View style={styles.code}>
        {LINES.map((line, i) => (
          <View key={i} style={styles.line}>
            <Text style={[Type.mono, styles.lineNo]}>{i + 1}</Text>
            <Text style={[Type.mono, styles.lineText]}>
              {line.map(([text, kind], j) => (
                <Text key={j} style={{ color: C[kind] }}>
                  {text}
                </Text>
              ))}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.status}>
        <View style={styles.statusLeft}>
          <StatusDot color={online ? "#28C840" : "#FEBC2E"} size={7} />
          <Text style={[Type.mono, styles.statusText]}>
            {online ? "online · outbox flushed" : "offline · 3 changes queued"}
          </Text>
        </View>
        <Feather name={online ? "wifi" : "wifi-off"} size={13} color={C.cmt} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: C.bg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    overflow: "hidden",
    width: "100%",
  },
  bar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 11,
    backgroundColor: C.bar,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  dots: { flexDirection: "row", gap: 6, width: 44 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  filename: { color: C.cmt, fontSize: 12 },
  code: { paddingVertical: 18, paddingRight: 16 },
  line: { flexDirection: "row", minHeight: 22, alignItems: "center" },
  lineNo: { color: C.gutter, fontSize: 12.5, width: 40, textAlign: "right", paddingRight: 16 },
  lineText: { color: C.plain, fontSize: 12.5, lineHeight: 22, flexShrink: 1 },
  status: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: C.border,
    backgroundColor: C.bar,
  },
  statusLeft: { flexDirection: "row", alignItems: "center", gap: 8 },
  statusText: { color: "#8B96A5", fontSize: 11.5 },
});
