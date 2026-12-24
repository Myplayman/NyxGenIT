import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  Body,
  BrandButton,
  Card,
  Eyebrow,
  FONT,
  H1,
  H2,
} from "@/components/Brand";
import { BrandPlate } from "@/components/BrandPlate";
import { useColors } from "@/hooks/useColors";
import { PROCESS_STEPS, SLA_PROMISES } from "@/constants/brandData";

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const isWeb = Platform.OS === "web";

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{
        paddingTop: (isWeb ? 67 : insets.top) + 8,
        paddingBottom: 120,
      }}
    >
      {/* Hero */}
      <View style={styles.section}>
        <Eyebrow>Nyxgen IT</Eyebrow>
        <H1 style={{ marginTop: 18 }}>
          Let&apos;s build something{" "}
          <H1 style={{ color: colors.primary }}>remarkable together.</H1>
        </H1>
        <Body muted style={{ marginTop: 14, fontSize: 16, lineHeight: 24 }}>
          A marketing and technology agency for ambitious brands. Strategy,
          creative, software and AI: a dedicated team for all services, across India
          and the United States.
        </Body>

        <BrandPlate height={220} style={{ marginTop: 22 }} variant="cube" />

        <View style={{ marginTop: 20, gap: 12 }}>
          <BrandButton
            label="Book a free strategy call"
            icon={<Feather name="calendar" size={18} color={colors.primaryForeground} />}
            onPress={() => router.push("/(tabs)/contact")}
          />
          <BrandButton
            label="Explore services"
            variant="outline"
            icon={<Feather name="arrow-right" size={18} color={colors.foreground} />}
            onPress={() => router.push("/(tabs)/services")}
          />
        </View>
      </View>

      {/* Stats strip */}
      <View style={styles.statsRow}>
        {[
          { k: "12+", v: "years building brands" },
          { k: "2 HQs", v: "India · United States" },
          { k: "1 day", v: "reply guarantee" },
        ].map((s, i) => (
          <Card key={i} style={{ flex: 1, padding: 14 }}>
            <Body
              style={{
                fontFamily: FONT.extrabold,
                fontSize: 22,
                color: colors.primary,
                letterSpacing: -0.6,
              }}
            >
              {s.k}
            </Body>
            <Body muted style={{ fontSize: 12, marginTop: 4 }}>
              {s.v}
            </Body>
          </Card>
        ))}
      </View>

      {/* Process */}
      <View style={[styles.section, { paddingTop: 8 }]}>
        <Eyebrow>How we work</Eyebrow>
        <H2 style={{ marginTop: 14 }}>
          Three steps. <H2 style={{ color: colors.primary }}>No surprises.</H2>
        </H2>
        <View style={{ marginTop: 18, gap: 14 }}>
          {PROCESS_STEPS.map((s) => (
            <Card key={s.step}>
              <Body
                style={{
                  fontFamily: FONT.extrabold,
                  fontSize: 32,
                  color: colors.primary + "55",
                  letterSpacing: -1,
                }}
              >
                {s.step}
              </Body>
              <Body
                style={{
                  fontFamily: FONT.bold,
                  fontSize: 18,
                  marginTop: 4,
                }}
              >
                {s.title}
              </Body>
              <Body muted style={{ marginTop: 6 }}>
                {s.desc}
              </Body>
            </Card>
          ))}
        </View>
      </View>

      {/* SLA promises */}
      <View style={[styles.section, { paddingTop: 8 }]}>
        <Eyebrow>Our reply promises</Eyebrow>
        <H2 style={{ marginTop: 14 }}>
          How we treat{" "}
          <H2 style={{ color: colors.primary }}>every first message.</H2>
        </H2>
        <View style={{ marginTop: 18, gap: 12 }}>
          {SLA_PROMISES.map((p) => (
            <Card key={p.title} style={styles.slaRow}>
              <View
                style={[
                  styles.slaIcon,
                  { backgroundColor: colors.primary + "1F" },
                ]}
              >
                <Feather
                  name={p.icon as keyof typeof Feather.glyphMap}
                  size={18}
                  color={colors.primary}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Body style={{ fontFamily: FONT.bold, fontSize: 15 }}>
                  {p.title}
                </Body>
                <Body muted style={{ marginTop: 4, fontSize: 13 }}>
                  {p.desc}
                </Body>
              </View>
            </Card>
          ))}
        </View>
      </View>

      {/* Final CTA */}
      <View style={styles.section}>
        <Card
          style={{
            backgroundColor: colors.foreground,
            borderColor: colors.foreground,
            padding: 24,
          }}
        >
          <Body
            style={{
              fontFamily: FONT.extrabold,
              fontSize: 24,
              color: colors.background,
              letterSpacing: -0.6,
              lineHeight: 28,
            }}
          >
            Ready when you are.
          </Body>
          <Body
            style={{
              color: colors.background + "B3",
              marginTop: 10,
              marginBottom: 18,
            }}
          >
            One business day from your note to a real reply from a senior
            strategist.
          </Body>
          <BrandButton
            label="Start the conversation"
            icon={
              <Feather name="send" size={18} color={colors.primaryForeground} />
            }
            onPress={() => router.push("/(tabs)/contact")}
          />
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 20,
    marginTop: 24,
  },
  slaRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    padding: 16,
  },
  slaIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
});
