import { Feather } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Linking,
  Platform,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
  useWindowDimensions,
} from "react-native";
import { Fonts, Layout } from "../constants/theme";
import { useTheme } from "./ThemeContext";

export type IconName = React.ComponentProps<typeof Feather>["name"];

const isWeb = Platform.OS === "web";

/** Web-only style props (transitions, blur) that RN's types don't know about. */
export const webStyle = (s: Record<string, any>): any => (isWeb ? s : {});

export function useLayout() {
  const { width } = useWindowDimensions();
  return {
    width,
    isMobile: width < 640,
    isDesktop: width >= 960,
    gutter: width < 640 ? 20 : 32,
  };
}

export const Type = StyleSheet.create({
  display: { fontFamily: Fonts.display, fontWeight: "700" },
  heading: { fontFamily: Fonts.display, fontWeight: "600" },
  body: { fontFamily: Fonts.body },
  mono: { fontFamily: Fonts.mono },
});

export function openUrl(url: string) {
  if (isWeb && /^https?:/.test(url)) {
    window.open(url, "_blank", "noopener,noreferrer");
  } else {
    Linking.openURL(url);
  }
}

export async function copyToClipboard(text: string) {
  try {
    if (isWeb && navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  return false;
}

export function Container({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const { gutter } = useLayout();
  return (
    <View
      style={[
        { maxWidth: Layout.maxWidth, width: "100%", alignSelf: "center", paddingHorizontal: gutter },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function Eyebrow({ children, color }: { children: string; color?: string }) {
  const { colors } = useTheme();
  return (
    <Text style={[Type.mono, styles.eyebrow, { color: color ?? colors.accent }]}>
      {children}
    </Text>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  const { colors } = useTheme();
  const { isMobile } = useLayout();
  return (
    <View style={[styles.sectionHeader, isMobile && { flexDirection: "column", alignItems: "flex-start" }]}>
      <View style={{ flex: isMobile ? undefined : 1, gap: 12, maxWidth: 640 }}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Text style={[Type.display, styles.sectionTitle, { color: colors.text }, isMobile && { fontSize: 30, lineHeight: 36 }]}>
          {title}
        </Text>
        {description ? (
          <Text style={[Type.body, styles.sectionDesc, { color: colors.textSecondary }]}>
            {description}
          </Text>
        ) : null}
      </View>
      {action}
    </View>
  );
}

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "ghost";
  icon?: IconName;
  iconLeft?: IconName;
  size?: "md" | "lg";
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  onPress,
  variant = "primary",
  icon,
  iconLeft,
  size = "md",
  style,
}: ButtonProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={(state: any) => {
        const hovered = state.hovered || state.pressed;
        const base: any[] = [styles.btn, size === "lg" && styles.btnLg, webStyle(TRANSITION)];
        if (variant === "primary") {
          base.push({
            backgroundColor: colors.accent,
            borderColor: colors.accent,
            opacity: hovered ? 0.9 : 1,
            transform: [{ translateY: hovered ? -1 : 0 }],
          });
        } else if (variant === "secondary") {
          base.push({
            backgroundColor: hovered ? colors.surfaceHover : colors.surface,
            borderColor: hovered ? colors.borderStrong : colors.border,
          });
        } else {
          base.push({ borderColor: "transparent", paddingHorizontal: 4 });
        }
        return [...base, style];
      }}
    >
      {(state: any) => {
        const color =
          variant === "primary" ? colors.onAccent : variant === "ghost" ? colors.accent : colors.text;
        return (
          <>
            {iconLeft && <Feather name={iconLeft} size={16} color={color} />}
            <Text style={[Type.body, styles.btnText, size === "lg" && { fontSize: 15 }, { color }]}>
              {label}
            </Text>
            {icon && (
              <View style={[webStyle(TRANSITION), { transform: [{ translateX: state.hovered ? 3 : 0 }] }]}>
                <Feather name={icon} size={16} color={color} />
              </View>
            )}
          </>
        );
      }}
    </Pressable>
  );
}

export function IconButton({
  icon,
  onPress,
  label,
  size = 38,
}: {
  icon: IconName;
  onPress: () => void;
  label: string;
  size?: number;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel={label}
      accessibilityRole="button"
      style={(state: any) => [
        styles.iconBtn,
        webStyle(TRANSITION),
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: state.hovered ? colors.surfaceHover : colors.surface,
          borderColor: state.hovered ? colors.borderStrong : colors.border,
        },
      ]}
    >
      {(state: any) => (
        <Feather name={icon} size={16} color={state.hovered ? colors.text : colors.textSecondary} />
      )}
    </Pressable>
  );
}

export function Tag({ label, accent }: { label: string; accent?: boolean }) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.tag,
        {
          backgroundColor: accent ? colors.accentSoft : colors.backgroundAlt,
          borderColor: accent ? colors.accentBorder : colors.border,
        },
      ]}
    >
      <Text style={[Type.mono, styles.tagText, { color: accent ? colors.accent : colors.textSecondary }]}>
        {label}
      </Text>
    </View>
  );
}

export function StatusDot({ color, size = 8 }: { color: string; size?: number }) {
  return (
    <View
      style={[
        { width: size, height: size, borderRadius: size / 2, backgroundColor: color },
        webStyle({ animationName: "pulse-dot", animationDuration: "2.4s", animationIterationCount: "infinite" }),
      ]}
    />
  );
}

export function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }, style]}>
      {children}
    </View>
  );
}

/** Fades and lifts children in on mount. */
export function Reveal({
  children,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const progress = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 600,
      delay,
      useNativeDriver: !isWeb,
    }).start();
  }, [delay, progress]);
  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progress,
          transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

/** Equal-width responsive grid; measures itself so columns never overflow. */
export function Grid({
  columns,
  gap = 20,
  children,
}: {
  columns: number;
  gap?: number;
  children: React.ReactNode;
}) {
  const [width, setWidth] = useState(0);
  const items = React.Children.toArray(children);
  const colWidth = columns === 1 || !width ? "100%" : (width - gap * (columns - 1)) / columns;
  return (
    <View
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      style={{ flexDirection: "row", flexWrap: "wrap", gap }}
    >
      {items.map((child, i) => (
        <View key={i} style={{ width: colWidth as any }}>
          {child}
        </View>
      ))}
    </View>
  );
}

export const TRANSITION = {
  transitionProperty: "background-color, border-color, transform, opacity, box-shadow",
  transitionDuration: "200ms",
  transitionTimingFunction: "ease-out",
};

const styles = StyleSheet.create({
  eyebrow: {
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: "uppercase",
    fontWeight: "500",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 20,
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 40,
    lineHeight: 46,
    letterSpacing: -1,
  },
  sectionDesc: {
    fontSize: 16,
    lineHeight: 26,
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    borderWidth: 1,
    alignSelf: "flex-start",
  },
  btnLg: {
    paddingHorizontal: 22,
    paddingVertical: 14,
  },
  btnText: {
    fontSize: 14,
    fontWeight: "600",
  },
  iconBtn: {
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  tag: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 11.5,
  },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
  },
});
