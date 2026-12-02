import React from "react";
import {
  Image,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=90";

const COLORS = {
  turquoise: "#28A5AC",
  turquoiseDark: "#249DA4",
  text: "#303830",
  muted: "#999B94",
};

export default function HeroDailyStart() {
  const { width } = useWindowDimensions();

  const compact = width < 360;

  const imageHeight = Math.min(Math.max(width * 0.55, 180), 245);

  const horizontalPadding = compact ? 18 : width >= 600 ? 32 : 24;

  return (
    <View
      className="mt-4 overflow-hidden rounded-[16px] bg-white"
      style={{
        borderWidth: 1,
        borderColor: "#EDF0EB",
        shadowColor: "#304B36",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 12,
        elevation: 3,
      }}
    >
      {/* HERO IMAGE */}
      <View className="relative w-full overflow-hidden">
        <Image
          source={{ uri: HERO_IMAGE }}
          resizeMode="cover"
          style={{
            width: "100%",
            height: imageHeight,
          }}
        />

        {/* Subtle image overlay */}
        <View className="absolute inset-0 bg-black/10" />

        {/* Bottom image depth */}
        <View className="absolute bottom-0 left-0 right-0 h-12 bg-black/10" />
      </View>

      {/* DAILY THOUGHT */}
      <View
        className="items-center bg-white pb-4 pt-1"
        style={{
          paddingHorizontal: horizontalPadding,
        }}
      >
        {/* Overlapping quote icon */}
        <View
          className="-mt-6 h-10 w-10 items-center justify-center rounded-full border-[3px] border-white bg-[#F5FAF7]"
          style={{
            shadowColor: "#304B36",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <Text className="font-serif text-[27px] leading-7 text-[#28A5AC]">
            “
          </Text>
        </View>

        {/* Thought */}
        <Text
          className="mt-3 text-center font-serif text-[13px] leading-[21px] text-[#303830]"
          style={{
            maxWidth: 480,
          }}
        >
          You cannot be receptive when you are too full of yourself. The less
          you are, the more you receive.
        </Text>

        <Text className="mt-1.5 text-center text-[9px] leading-4 text-[#999B94]">
          Begin your day with a little space.
        </Text>
      </View>

      {/* START YOUR DAY */}
      <View
        className="bg-white px-3 pb-4 pt-1"
        style={{
          paddingHorizontal: compact ? 14 : 18,
        }}
      >
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => router.push("/(main)/yoga")}
          accessibilityRole="button"
          accessibilityLabel="Start your day"
          accessibilityHint="Opens your yoga and wellness practices"
          className="h-[46px] w-full flex-row items-center justify-center rounded-[9px] border bg-white"
          style={{
            borderColor: COLORS.turquoise,
          }}
        >
          <Ionicons name="play-outline" size={14} color={COLORS.turquoise} />

          <Text className="ml-1.5 text-[10px] font-bold tracking-[0.2px] text-[#249DA4]">
            Start Your Day
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
