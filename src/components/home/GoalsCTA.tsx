import React from "react";
import {
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

type GoalsCTAProps = {
  activeGoals?: number;
};

export default function GoalsCTA({ activeGoals = 0 }: GoalsCTAProps) {
  const { width } = useWindowDimensions();

  const hasActiveGoals = activeGoals > 0;
  const isSmallPhone = width < 360;
  const isTablet = width >= 600;

  const cardHeight = isSmallPhone ? 205 : isTablet ? 235 : 220;
  const horizontalPadding = isSmallPhone ? 16 : isTablet ? 24 : 20;
  const headingSize = isSmallPhone ? 25 : isTablet ? 31 : 28;

  const handlePress = () => {
    router.push("/(main)/goals" as any);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.92}
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={
        hasActiveGoals
          ? `View your ${activeGoals} active goals`
          : "Set your wellness goals"
      }
      accessibilityHint="Opens your goals and progress"
      className="mt-8 mb-6 w-full overflow-hidden rounded-[22px] border border-white/10"
      style={{
        shadowColor: "#17251B",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.13,
        shadowRadius: 12,
        elevation: 4,
      }}
    >
      <ImageBackground
        source={require("../../../assets/images/goals-cta.jpg")}
        resizeMode="cover"
        style={{ height: cardHeight }}
        imageStyle={{
          transform: [{ scale: 1.02 }],
        }}
      >
        {/* MAIN DARK OVERLAY */}
        <View className="absolute inset-0 bg-[#17251B]/45" />

        {/* BOTTOM DEPTH */}
        <View className="absolute inset-x-0 bottom-0 h-36 bg-[#17251B]/55" />

        {/* SUBTLE IMAGE TINT */}
        <View className="absolute inset-0 bg-[#304B36]/10" />

        {/* DECORATIVE GLOW */}
        <View
          pointerEvents="none"
          className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/5"
        />

        <View
          className="flex-1 justify-between"
          style={{
            paddingHorizontal: horizontalPadding,
            paddingVertical: isSmallPhone ? 15 : 19,
          }}
        >
          {/* TOP SECTION */}
          <View className="flex-row flex-wrap items-center justify-between gap-y-2">
            {/* GOALS LABEL */}
            <View className="flex-row items-center rounded-full border border-white/15 bg-black/15 px-3 py-1.5">
              <Ionicons name="flag-outline" size={12} color="#FFFFFF" />

              <Text className="ml-1.5 text-[8px] font-extrabold uppercase tracking-[1.5px] text-white">
                Goals
              </Text>
            </View>

            {/* ACTIVE COUNT */}
            {hasActiveGoals && (
              <View className="flex-row items-center rounded-full border border-white/10 bg-black/20 px-3 py-1.5">
                <View className="h-1.5 w-1.5 rounded-full bg-[#B9D7B7]" />

                <Text className="ml-1.5 text-[9px] font-bold text-white">
                  {activeGoals} active {activeGoals === 1 ? "goal" : "goals"}
                </Text>
              </View>
            )}
          </View>

          {/* MAIN CONTENT */}
          <View className="mt-3">
            <Text
              className="font-serif font-bold leading-[34px] text-white"
              style={{
                fontSize: headingSize,
                lineHeight: headingSize + 5,
              }}
            >
              Set your goals
            </Text>

            <Text
              className="mt-1.5 text-[10px] font-medium leading-[16px] text-white/85"
              style={{
                maxWidth: isTablet ? 380 : 285,
              }}
            >
              Create goals and keep track of your progress.
            </Text>
          </View>

          {/* BOTTOM CTA */}
          <View className="flex-row flex-wrap items-center justify-between gap-y-3">
            {/* BOTTOM MESSAGE */}
            <View className="mr-2 flex-1 flex-row items-center">
              <Ionicons
                name={
                  hasActiveGoals
                    ? "checkmark-circle-outline"
                    : "add-circle-outline"
                }
                size={14}
                color="#D7E6D4"
              />

              <Text className="ml-1.5 flex-1 text-[9px] font-semibold leading-[14px] text-white/85">
                {hasActiveGoals
                  ? "Keep tracking your progress"
                  : "Create your first goal"}
              </Text>
            </View>

            {/* VIEW GOALS BUTTON */}
            <View className="shrink-0 flex-row items-center rounded-full bg-white px-3.5 py-2.5">
              <Text className="text-[9px] font-extrabold text-[#304B36]">
                View goals
              </Text>

              <View className="ml-2 h-5 w-5 items-center justify-center rounded-full bg-[#E9F0E6]">
                <Ionicons name="arrow-forward" size={11} color="#304B36" />
              </View>
            </View>
          </View>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}
