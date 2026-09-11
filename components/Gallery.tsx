import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import React, { useEffect, useRef, useState } from "react";
import {
  Modal,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useTheme } from "./ThemeContext";
import { IconButton, TRANSITION, Type, useLayout, webStyle } from "./ui";

const PHONE_RATIO = 2400 / 1080;

/** Horizontally scrolling device frames with a tap-to-enlarge lightbox. */
export function PhoneGallery({ images }: { images: any[] }) {
  const { colors } = useTheme();
  const { isMobile } = useLayout();
  const scrollRef = useRef<ScrollView>(null);
  const [offset, setOffset] = useState(0);
  const [viewport, setViewport] = useState(0);
  const [contentW, setContentW] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const frameW = isMobile ? 190 : 230;
  const gap = 20;
  const step = (frameW + gap) * 2;

  const scrollBy = (dir: 1 | -1) =>
    scrollRef.current?.scrollTo({ x: Math.max(0, offset + dir * step), animated: true });

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => setOffset(e.nativeEvent.contentOffset.x);

  const canPrev = offset > 4;
  const canNext = offset + viewport < contentW - 4;

  return (
    <View>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onLayout={(e) => setViewport(e.nativeEvent.layout.width)}
        onContentSizeChange={(w) => setContentW(w)}
        contentContainerStyle={{ gap, paddingVertical: 8 }}
      >
        {images.map((src, i) => (
          <Pressable
            key={i}
            onPress={() => setLightbox(i)}
            accessibilityLabel={`Enlarge screenshot ${i + 1}`}
            style={(state: any) => [
              styles.phone,
              webStyle(TRANSITION),
              {
                width: frameW,
                height: frameW * PHONE_RATIO,
                borderColor: colors.phoneFrame,
                transform: [{ translateY: state.hovered ? -4 : 0 }],
              },
            ]}
          >
            <Image source={src} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="top" />
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.controls}>
        <Text style={[Type.mono, { color: colors.textMuted, fontSize: 12 }]}>
          {images.length} screenshots · click to enlarge
        </Text>
        <View style={{ flexDirection: "row", gap: 8, opacity: canPrev || canNext ? 1 : 0 }}>
          <View style={{ opacity: canPrev ? 1 : 0.35 }}>
            <IconButton icon="chevron-left" label="Previous screenshots" onPress={() => scrollBy(-1)} />
          </View>
          <View style={{ opacity: canNext ? 1 : 0.35 }}>
            <IconButton icon="chevron-right" label="Next screenshots" onPress={() => scrollBy(1)} />
          </View>
        </View>
      </View>

      <Lightbox images={images} index={lightbox} onChange={setLightbox} />
    </View>
  );
}

export function BrowserFrame({ image, url }: { image: any; url?: string }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.browser, { borderColor: colors.border, backgroundColor: colors.surface }]}>
      <View style={[styles.browserBar, { borderBottomColor: colors.border }]}>
        <View style={{ flexDirection: "row", gap: 6 }}>
          {[0, 1, 2].map((i) => (
            <View key={i} style={[styles.browserDot, { backgroundColor: colors.borderStrong }]} />
          ))}
        </View>
        {url ? (
          <View style={[styles.urlPill, { backgroundColor: colors.backgroundAlt }]}>
            <Feather name="lock" size={10} color={colors.textMuted} />
            <Text style={[Type.mono, { color: colors.textMuted, fontSize: 11.5 }]} numberOfLines={1}>
              {url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </Text>
          </View>
        ) : null}
        <View style={{ width: 42 }} />
      </View>
      <Image source={image} style={{ width: "100%", aspectRatio: 1.85 }} contentFit="cover" contentPosition="top" />
    </View>
  );
}

function Lightbox({
  images,
  index,
  onChange,
}: {
  images: any[];
  index: number | null;
  onChange: (i: number | null) => void;
}) {
  const open = index !== null;

  useEffect(() => {
    if (!open || Platform.OS !== "web") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") onChange(Math.min(images.length - 1, (index ?? 0) + 1));
      if (e.key === "ArrowLeft") onChange(Math.max(0, (index ?? 0) - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, images.length, onChange]);

  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={() => onChange(null)}>
      <Pressable style={styles.backdrop} onPress={() => onChange(null)}>
        {open && (
          <>
            <Image source={images[index!]} style={styles.lightboxImage} contentFit="contain" />
            <View style={styles.lightboxBar}>
              <LightboxBtn icon="chevron-left" disabled={index === 0} onPress={() => onChange(index! - 1)} />
              <Text style={[Type.mono, { color: "#fff", fontSize: 13 }]}>
                {index! + 1} / {images.length}
              </Text>
              <LightboxBtn
                icon="chevron-right"
                disabled={index === images.length - 1}
                onPress={() => onChange(index! + 1)}
              />
              <LightboxBtn icon="x" onPress={() => onChange(null)} />
            </View>
          </>
        )}
      </Pressable>
    </Modal>
  );
}

function LightboxBtn({
  icon,
  onPress,
  disabled,
}: {
  icon: React.ComponentProps<typeof Feather>["name"];
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      disabled={disabled}
      onPress={(e) => {
        e.stopPropagation();
        onPress();
      }}
      style={[styles.lightboxBtn, { opacity: disabled ? 0.3 : 1 }]}
    >
      <Feather name={icon} size={18} color="#fff" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  phone: {
    borderRadius: 26,
    borderWidth: 6,
    overflow: "hidden",
    backgroundColor: "#000",
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  browser: { borderWidth: 1, borderRadius: 14, overflow: "hidden" },
  browserBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  browserDot: { width: 10, height: 10, borderRadius: 5 },
  urlPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
    flexShrink: 1,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(3,5,8,0.92)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  lightboxImage: { width: "100%", height: "82%" },
  lightboxBar: { flexDirection: "row", alignItems: "center", gap: 16, marginTop: 18 },
  lightboxBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
});
