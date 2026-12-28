import React from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import Svg, { Circle, Defs, Polygon, RadialGradient, Rect, Stop } from "react-native-svg";

interface BrandPlateProps {
  height?: number;
  style?: StyleProp<ViewStyle>;
  variant?: "cube" | "grid";
}

const ORANGE = "#ff671e";
const ORANGE_SOFT = "#ffa678";
const INK = "#0b0b0f";
const CHARCOAL = "#15151b";

export function BrandPlate({ height = 220, style, variant = "cube" }: BrandPlateProps) {
  return (
    <View
      style={[
        styles.plate,
        {
          height,
          backgroundColor: INK,
        },
        style,
      ]}
    >
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 400 220"
        preserveAspectRatio="xMidYMid slice"
        style={StyleSheet.absoluteFillObject}
      >
        <Defs>
          <RadialGradient id="orangeGlow" cx="78%" cy="18%" r="70%">
            <Stop offset="0%" stopColor={ORANGE} stopOpacity="0.42" />
            <Stop offset="100%" stopColor={ORANGE} stopOpacity="0" />
          </RadialGradient>
          <RadialGradient id="softGlow" cx="15%" cy="92%" r="60%">
            <Stop offset="0%" stopColor={ORANGE_SOFT} stopOpacity="0.22" />
            <Stop offset="100%" stopColor={ORANGE_SOFT} stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="400" height="220" fill={CHARCOAL} />
        <Rect x="0" y="0" width="400" height="220" fill="url(#orangeGlow)" />
        <Rect x="0" y="0" width="400" height="220" fill="url(#softGlow)" />

        {variant === "cube" ? (
          <CubeMark x={200} y={110} scale={0.85} />
        ) : (
          <GridMark />
        )}
      </Svg>
    </View>
  );
}

function CubeMark({ x, y, scale }: { x: number; y: number; scale: number }) {
  const s = scale;
  const px = (cx: number) => x + (cx - 90) * s;
  const py = (cy: number) => y + (cy - 90) * s;
  const sw = 4 * s;
  return (
    <>
      <Polygon
        points={`${px(90)},${py(31.5)} ${px(139.5)},${py(60.75)} ${px(90)},${py(90)} ${px(40.5)},${py(60.75)}`}
        stroke={ORANGE}
        strokeWidth={sw}
        strokeLinejoin="round"
        fill={ORANGE}
        fillOpacity="0.22"
      />
      <Polygon
        points={`${px(139.5)},${py(60.75)} ${px(139.5)},${py(121.5)} ${px(90)},${py(150.75)} ${px(90)},${py(90)}`}
        stroke={ORANGE}
        strokeWidth={sw}
        strokeLinejoin="round"
        fill={ORANGE}
        fillOpacity="0.12"
      />
      <Polygon
        points={`${px(40.5)},${py(60.75)} ${px(40.5)},${py(121.5)} ${px(90)},${py(150.75)} ${px(90)},${py(90)}`}
        stroke={ORANGE}
        strokeWidth={sw}
        strokeLinejoin="round"
        fill={ORANGE}
        fillOpacity="0.05"
      />
      <Circle cx={px(40.5)} cy={py(121.5)} r={5 * s} fill={ORANGE} />
      <Circle cx={px(139.5)} cy={py(121.5)} r={5 * s} fill={ORANGE} />
      <Circle cx={px(90)} cy={py(150.75)} r={5 * s} fill={ORANGE} />
    </>
  );
}

function GridMark() {
  const lines: React.ReactElement[] = [];
  for (let i = 0; i <= 8; i++) {
    const x = (i / 8) * 400;
    lines.push(
      <Rect
        key={`v${i}`}
        x={x - 0.4}
        y="0"
        width="0.8"
        height="220"
        fill={ORANGE}
        fillOpacity="0.08"
      />,
    );
  }
  for (let j = 0; j <= 5; j++) {
    const y = (j / 5) * 220;
    lines.push(
      <Rect
        key={`h${j}`}
        x="0"
        y={y - 0.4}
        width="400"
        height="0.8"
        fill={ORANGE}
        fillOpacity="0.08"
      />,
    );
  }
  return (
    <>
      {lines}
      <CubeMark x={300} y={110} scale={0.6} />
      <Circle cx="80" cy="110" r="6" fill={ORANGE} />
      <Circle cx="160" cy="70" r="4" fill={ORANGE_SOFT} fillOpacity="0.7" />
      <Circle cx="140" cy="170" r="3.5" fill={ORANGE_SOFT} fillOpacity="0.6" />
      <Rect x="80" y="108" width="80" height="2" fill={ORANGE} fillOpacity="0.5" />
      <Rect x="80" y="108" width="2" height="60" fill={ORANGE} fillOpacity="0.5" />
    </>
  );
}

const styles = StyleSheet.create({
  plate: {
    borderRadius: 20,
    overflow: "hidden",
  },
});
