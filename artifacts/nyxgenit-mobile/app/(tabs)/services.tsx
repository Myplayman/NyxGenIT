import React from "react";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  Body,
  Card,
  Eyebrow,
  FONT,
  H1,
} from "@/components/Brand";
import { useColors } from "@/hooks/useColors";
import { SERVICES } from "@/constants/brandData";

export default function ServicesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{
        paddingTop: (isWeb ? 67 : insets.top) + 8,
        paddingBottom: 140,
        paddingHorizontal: 20,
      }}
    >
      <View style={{ paddingTop: 28 }}>
        <Eyebrow>What we do</Eyebrow>
        <H1 style={{ marginTop: 18, fontSize: 36, lineHeight: 40 }}>
          Eight capabilities.{" "}
          <H1
            style={{
              fontSize: 36,
              lineHeight: 40,
              color: colors.primary,
            }}
          >
            Dedicated team for all services.
          </H1>
        </H1>
        <Body muted style={{ marginTop: 14, fontSize: 15 }}>
          Pick the lane you need today. We bring strategists, creatives and
          engineers under a single point of contact.
        </Body>
      </View>

      <View style={{ marginTop: 24, gap: 14 }}>
        {SERVICES.map((s) => (
          <Card key={s.slug}>
            <View style={styles.serviceHeader}>
              <View
                style={[
                  styles.serviceIcon,
                  { backgroundColor: colors.primary + "1F" },
                ]}
              >
                <Feather
                  name={s.icon as keyof typeof Feather.glyphMap}
                  size={20}
                  color={colors.primary}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Body
                  style={{
                    fontFamily: FONT.extrabold,
                    fontSize: 18,
                    letterSpacing: -0.4,
                  }}
                >
                  {s.title}
                </Body>
              </View>
            </View>
            <Body muted style={{ marginTop: 10, lineHeight: 22 }}>
              {s.tagline}
            </Body>
            <View style={{ marginTop: 14, gap: 8 }}>
              {s.bullets.map((b) => (
                <View key={b} style={styles.bulletRow}>
                  <View
                    style={[
                      styles.bulletDot,
                      { backgroundColor: colors.primary },
                    ]}
                  />
                  <Body style={{ flex: 1, fontSize: 14 }}>{b}</Body>
                </View>
              ))}
            </View>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  serviceHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  serviceIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
  },
});
