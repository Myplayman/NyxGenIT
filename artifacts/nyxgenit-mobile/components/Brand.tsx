import React, { useRef } from "react";
import {
  ActivityIndicator,
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";

export const FONT = {
  regular: "InterTight_400Regular",
  medium: "InterTight_500Medium",
  semibold: "InterTight_600SemiBold",
  bold: "InterTight_700Bold",
  extrabold: "InterTight_800ExtraBold",
};

export function Eyebrow({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  const colors = useColors();
  return (
    <View
      style={[
        styles.eyebrowWrap,
        {
          backgroundColor: colors.primary + "1F",
          borderColor: colors.primary + "33",
        },
      ]}
    >
      <View
        style={[styles.eyebrowDot, { backgroundColor: colors.primary }]}
      />
      <Text
        style={[
          styles.eyebrowText,
          { color: colors.primary, fontFamily: FONT.bold },
          style,
        ]}
      >
        {children}
      </Text>
    </View>
  );
}

interface BrandButtonProps {
  label: string;
  onPress: () => void;
  variant?: "primary" | "outline" | "ghost";
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  testID?: string;
  fullWidth?: boolean;
}

export function BrandButton({
  label,
  onPress,
  variant = "primary",
  disabled,
  loading,
  icon,
  testID,
  fullWidth = true,
}: BrandButtonProps) {
  const colors = useColors();
  const scale = useRef(new Animated.Value(1)).current;

  const bg =
    variant === "primary"
      ? colors.primary
      : variant === "outline"
        ? "transparent"
        : "transparent";
  const fg =
    variant === "primary" ? colors.primaryForeground : colors.foreground;
  const borderColor =
    variant === "outline" ? colors.border : "transparent";

  const springTo = (toValue: number) =>
    Animated.spring(scale, {
      toValue,
      useNativeDriver: true,
      friction: 6,
      tension: 220,
    }).start();

  return (
    <Animated.View
      style={{
        transform: [{ scale }],
        alignSelf: fullWidth ? "stretch" : "flex-start",
      }}
    >
      <Pressable
        testID={testID}
        onPressIn={() => {
          if (!(disabled || loading)) springTo(0.97);
        }}
        onPressOut={() => springTo(1)}
        onPress={() => {
          if (Platform.OS !== "web") {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
          }
          onPress();
        }}
        disabled={disabled || loading}
        style={({ pressed }) => [
          styles.btn,
          {
            backgroundColor: bg,
            borderColor,
            borderWidth: variant === "outline" ? 1.5 : 0,
            opacity: disabled ? 0.5 : pressed ? 0.9 : 1,
          },
        ]}
      >
        {loading ? (
          <ActivityIndicator color={fg} />
        ) : (
          <View style={styles.btnInner}>
            {icon}
            <Text style={[styles.btnLabel, { color: fg, fontFamily: FONT.bold }]}>
              {label}
            </Text>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

export function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const colors = useColors();
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function H1({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  const colors = useColors();
  return (
    <Text
      style={[
        {
          color: colors.foreground,
          fontFamily: FONT.extrabold,
          fontSize: 40,
          lineHeight: 44,
          letterSpacing: -1.4,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function H2({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  const colors = useColors();
  return (
    <Text
      style={[
        {
          color: colors.foreground,
          fontFamily: FONT.extrabold,
          fontSize: 28,
          lineHeight: 32,
          letterSpacing: -0.8,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function Body({
  children,
  style,
  muted,
}: {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
  muted?: boolean;
}) {
  const colors = useColors();
  return (
    <Text
      style={[
        {
          color: muted ? colors.mutedForeground : colors.foreground,
          fontFamily: FONT.regular,
          fontSize: 15,
          lineHeight: 22,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  eyebrowWrap: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    gap: 8,
  },
  eyebrowDot: {
    height: 6,
    width: 6,
    borderRadius: 3,
  },
  eyebrowText: {
    fontSize: 11,
    letterSpacing: 1.4,
    textTransform: "uppercase",
  },
  btn: {
    height: 54,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 22,
  },
  btnInner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  btnLabel: {
    fontSize: 15,
    letterSpacing: 0.2,
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
  },
});
