import React from "react";
import { View, Text, Pressable, useWindowDimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const COLORS = {
  primary: "#4D6A50",
  dark: "#304B36",
  deeper: "#263D2C",
  white: "#FFFFFF",
  secondary: "#E8EFE8",
  muted: "#D0DDD1",
  gold: "#D2B477",
  chip: "rgba(255,255,255,0.13)",
  chipBorder: "rgba(255,255,255,0.20)",
  divider: "rgba(255,255,255,0.18)",
};

const CATEGORIES = [
  {
    icon: "person-outline" as const,
    label: "Personal details",
  },
  {
    icon: "fitness-outline" as const,
    label: "Health",
  },
  {
    icon: "leaf-outline" as const,
    label: "Lifestyle",
  },
];

export default function HealthProfileCTA() {
  const { width } = useWindowDimensions();

  const isCompact = width < 360;
  const isTablet = width >= 600;

  const handlePress = () => {
    router.push("/(main)/health-profile" as any);
  };

  const iconSize = isCompact ? 52 : isTablet ? 66 : 60;
  const headingSize = isCompact ? 16 : isTablet ? 21 : 19;
  const descriptionSize = isCompact ? 10 : 11;

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel="View your health profile"
      accessibilityHint="Opens your personal health profile"
      className="mb-5 mt-4 w-full overflow-hidden rounded-[26px]"
      style={({ pressed }) => ({
        transform: [{ scale: pressed ? 0.99 : 1 }],
        shadowColor: "#263D2C",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: pressed ? 0.1 : 0.17,
        shadowRadius: 13,
        elevation: 4,
      })}
    >
      <View
        className="overflow-hidden rounded-[26px]"
        style={{
          backgroundColor: COLORS.primary,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.12)",
        }}
      >
        {/* TOP ACCENT */}
        <View className="h-[3px] flex-row">
          <View className="flex-1" style={{ backgroundColor: COLORS.gold }} />
          <View className="w-12" style={{ backgroundColor: COLORS.deeper }} />
        </View>

        {/* DECORATIVE BACKGROUND */}
        <View
          pointerEvents="none"
          className="absolute -right-14 top-20 h-44 w-44 rounded-full"
          style={{
            borderWidth: 1,
            borderColor: "rgba(255,255,255,0.07)",
          }}
        />

        <View
          pointerEvents="none"
          className="absolute -right-5 top-28 h-28 w-28 rounded-full"
          style={{
            borderWidth: 1,
            borderColor: "rgba(255,255,255,0.06)",
          }}
        />

        <View className="p-4">
          {/* HEADER */}
          <View className="mb-5 flex-row flex-wrap items-center justify-between gap-y-3">
            <View className="flex-row items-center">
              <View
                className="mr-2 h-[3px] w-5 rounded-full"
                style={{ backgroundColor: COLORS.gold }}
              />

              <Text
                className="text-[9px] font-extrabold tracking-[1.3px]"
                style={{ color: COLORS.secondary }}
              >
                YOUR PERSONAL HEALTH SPACE
              </Text>
            </View>

            <View
              className="flex-row items-center rounded-full px-2.5 py-1.5"
              style={{
                backgroundColor: COLORS.chip,
                borderWidth: 1,
                borderColor: COLORS.chipBorder,
              }}
            >
              <Ionicons
                name="heart-circle-outline"
                size={13}
                color={COLORS.gold}
              />

              <Text
                className="ml-1.5 text-[8px] font-extrabold tracking-wide"
                style={{ color: COLORS.white }}
              >
                HEALTH & WELLNESS
              </Text>
            </View>
          </View>

          {/* MAIN CONTENT */}
          <View className="flex-row items-center">
            {/* ICON */}
            <View
              className="shrink-0 items-center justify-center rounded-[20px]"
              style={{
                width: iconSize,
                height: iconSize,
                backgroundColor: "rgba(255,255,255,0.14)",
                borderWidth: 1,
                borderColor: COLORS.chipBorder,
              }}
            >
              <Ionicons
                name="heart-outline"
                size={isCompact ? 26 : isTablet ? 34 : 30}
                color={COLORS.white}
              />

              {/* CHECK BADGE */}
              <View
                className="absolute -bottom-1 -right-1 h-5 w-5 items-center justify-center rounded-full"
                style={{
                  backgroundColor: COLORS.gold,
                  borderWidth: 2,
                  borderColor: COLORS.primary,
                }}
              >
                <Ionicons name="checkmark" size={10} color={COLORS.deeper} />
              </View>
            </View>

            {/* TEXT */}
            <View className="ml-3.5 flex-1">
              <Text
                className="font-serif font-bold"
                style={{
                  color: COLORS.white,
                  fontSize: headingSize,
                  lineHeight: headingSize + 6,
                }}
              >
                Your health, all in one place.
              </Text>

              <Text
                className="mt-1.5 font-medium"
                style={{
                  color: COLORS.secondary,
                  fontSize: descriptionSize,
                  lineHeight: descriptionSize + 6,
                }}
              >
                Keep your health information, lifestyle and wellbeing details
                together in one personal profile.
              </Text>
            </View>
          </View>

          {/* CATEGORY CHIPS */}
          <View className="mt-5 flex-row flex-wrap">
            {CATEGORIES.map((item) => (
              <View
                key={item.label}
                className="mb-2 mr-2 flex-row items-center rounded-full px-3 py-2"
                style={{
                  backgroundColor: COLORS.chip,
                  borderWidth: 1,
                  borderColor: COLORS.chipBorder,
                }}
              >
                <Ionicons name={item.icon} size={12} color={COLORS.gold} />

                <Text
                  className="ml-1.5 text-[9px] font-bold"
                  style={{ color: COLORS.white }}
                >
                  {item.label}
                </Text>
              </View>
            ))}
          </View>

          {/* DIVIDER */}
          <View
            className="my-2 h-px"
            style={{ backgroundColor: COLORS.divider }}
          />

          {/* CTA BUTTON */}
          <View
            className="flex-row items-center rounded-[17px] px-3.5 py-3.5"
            style={{
              backgroundColor: COLORS.dark,
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.14)",
            }}
          >
            {/* BUTTON ICON */}
            <View
              className="h-9 w-9 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor: "rgba(255,255,255,0.13)",
              }}
            >
              <Ionicons name="medical-outline" size={17} color={COLORS.gold} />
            </View>

            {/* BUTTON TEXT */}
            <View className="ml-3 flex-1">
              <Text
                className="text-[11px] font-extrabold"
                style={{ color: COLORS.white }}
              >
                Explore Your Health Profile
              </Text>

              <Text
                className="mt-1 text-[9px] font-medium"
                style={{ color: COLORS.muted }}
              >
                Review your personal health information
              </Text>
            </View>

            {/* ARROW */}
            <View
              className="ml-2 h-9 w-9 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor: "rgba(255,255,255,0.15)",
              }}
            >
              <Ionicons name="arrow-forward" size={17} color={COLORS.white} />
            </View>
          </View>

          {/* FOOTER */}
          <View className="mt-4 flex-row flex-wrap items-center justify-center">
            <Ionicons
              name="shield-checkmark-outline"
              size={12}
              color={COLORS.gold}
            />

            <Text
              className="ml-1.5 text-center text-[8px] font-semibold"
              style={{ color: COLORS.secondary }}
            >
              Your personal wellbeing, thoughtfully organised
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
