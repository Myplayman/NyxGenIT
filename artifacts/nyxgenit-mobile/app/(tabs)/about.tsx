import React from "react";
import {
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Body, Card, Eyebrow, FONT, H1, H2 } from "@/components/Brand";
import { BrandPlate } from "@/components/BrandPlate";
import { useColors } from "@/hooks/useColors";
import { CONTACT_INFO } from "@/constants/brandData";

const STORY = [
  {
    title: "Senior strategists, not account managers",
    body: "Every engagement is led by someone with ten or more years in marketing or software. You speak directly to the people doing the work.",
  },
  {
    title: "Marketing and technology, under one roof",
    body: "We refuse the false split between creative agencies and dev shops. Brand, performance, software and AI are run by a quality team with one P&L.",
  },
  {
    title: "Honest about fit",
    body: "If we're not the right partner for what you need, we'll tell you on the first call and point you at someone better. No drip sequences afterwards.",
  },
];

export default function AboutScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{
        paddingTop: (isWeb ? 67 : insets.top) + 8,
        paddingBottom: 140,
      }}
    >
      <View style={styles.section}>
        <Eyebrow>About Nyxgen IT</Eyebrow>
        <H1 style={{ marginTop: 18, fontSize: 36, lineHeight: 40 }}>
          A small senior team{" "}
          <H1 style={{ fontSize: 36, lineHeight: 40, color: colors.primary }}>
            that ships.
          </H1>
        </H1>
        <Body muted style={{ marginTop: 14, fontSize: 16, lineHeight: 24 }}>
          Headquartered in Punjab, India with a US line in Vermont. We work
          remote-first across Asia-Pacific, EMEA and North America business
          hours.
        </Body>

        <BrandPlate height={180} variant="grid" style={{ marginTop: 22 }} />
      </View>

      <View style={styles.section}>
        <H2>How we run.</H2>
        <View style={{ marginTop: 18, gap: 14 }}>
          {STORY.map((s) => (
            <Card key={s.title}>
              <Body
                style={{
                  fontFamily: FONT.bold,
                  fontSize: 16,
                }}
              >
                {s.title}
              </Body>
              <Body muted style={{ marginTop: 8, lineHeight: 22 }}>
                {s.body}
              </Body>
            </Card>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Eyebrow>Find us</Eyebrow>
        <H2 style={{ marginTop: 14 }}>
          Two time zones.{" "}
          <H2 style={{ color: colors.primary }}>One promise.</H2>
        </H2>
        <View style={{ marginTop: 18, gap: 12 }}>
          {CONTACT_INFO.map((info) => {
            const iconName =
              info.kind === "email"
                ? "mail"
                : info.kind === "phone"
                  ? "phone"
                  : "map-pin";
            const inner = (
              <Card style={styles.contactRow}>
                <View
                  style={[
                    styles.contactIcon,
                    { backgroundColor: colors.primary + "1F" },
                  ]}
                >
                  <Feather
                    name={iconName}
                    size={18}
                    color={colors.primary}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Body
                    muted
                    style={{
                      fontSize: 11,
                      letterSpacing: 1.2,
                      textTransform: "uppercase",
                      fontFamily: FONT.bold,
                    }}
                  >
                    {info.title}
                  </Body>
                  <Body
                    style={{
                      fontFamily: FONT.bold,
                      fontSize: 15,
                      marginTop: 4,
                      color: info.href ? colors.primary : colors.foreground,
                    }}
                  >
                    {info.value}
                  </Body>
                  <Body muted style={{ marginTop: 4, fontSize: 13 }}>
                    {info.detail}
                  </Body>
                </View>
              </Card>
            );
            return info.href ? (
              <Pressable
                key={info.title}
                onPress={() => {
                  if (info.href) Linking.openURL(info.href).catch(() => {});
                }}
              >
                {inner}
              </Pressable>
            ) : (
              <View key={info.title}>{inner}</View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    padding: 16,
  },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
});
