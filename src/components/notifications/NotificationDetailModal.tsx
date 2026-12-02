import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { Notification, NotificationType } from "../../types/notification";

type Props = {
  visible: boolean;
  notification: Notification | null;
  onClose: () => void;
  onMarkAsRead: (id: string) => Promise<void>;
  onOpenAction: (notification: Notification) => void;
};

const TYPE_CONFIG: Record<
  NotificationType,
  {
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
    color: string;
    background: string;
  }
> = {
  goal: {
    label: "Goal",
    icon: "flag-outline",
    color: "#4D6A50",
    background: "#E7F0E5",
  },
  progress: {
    label: "Progress",
    icon: "trending-up-outline",
    color: "#58748B",
    background: "#EDF3F7",
  },
  consultation: {
    label: "Consultation",
    icon: "chatbubble-ellipses-outline",
    color: "#9A7A42",
    background: "#F7F1E5",
  },
  yoga: {
    label: "Yoga",
    icon: "body-outline",
    color: "#4D6A50",
    background: "#E7F0E5",
  },
  ayurveda: {
    label: "Ayurveda",
    icon: "leaf-outline",
    color: "#4D6A50",
    background: "#E7F0E5",
  },
  general: {
    label: "General",
    icon: "notifications-outline",
    color: "#58748B",
    background: "#EDF3F7",
  },
  system: {
    label: "System",
    icon: "settings-outline",
    color: "#65706A",
    background: "#EEF1EF",
  },
};

const formatDate = (value?: string | Date) => {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

export default function NotificationDetailModal({
  visible,
  notification,
  onClose,
  onMarkAsRead,
  onOpenAction,
}: Props) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();

  const [marking, setMarking] = useState(false);
  const [readError, setReadError] = useState<string | null>(null);

  const markRead = useCallback(async () => {
    if (!notification || notification.isRead) return;

    setMarking(true);
    setReadError(null);

    try {
      await onMarkAsRead(notification._id);
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
      setReadError("We couldn't update this notification. Please try again.");
    } finally {
      setMarking(false);
    }
  }, [notification, onMarkAsRead]);

  useEffect(() => {
    if (visible && notification && !notification.isRead) {
      void markRead();
    } else {
      setMarking(false);
      setReadError(null);
    }
  }, [visible, notification?._id, notification?.isRead, markRead]);

  if (!notification) return null;

  const config = TYPE_CONFIG[notification.type] ?? TYPE_CONFIG.general;

  const hasAction =
    !!notification.action?.type && notification.action.type !== "none";

  const handleRetry = () => {
    void markRead();
  };

  const modalMaxHeight = Math.max(
    280,
    Math.min(height - insets.top - insets.bottom - 28, 700),
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent={Platform.OS === "android"}
      onRequestClose={onClose}
    >
      {/* Backdrop is intentionally NOT pressable.
          Tapping outside never dismisses the modal. */}
      <View className="flex-1 items-center justify-center bg-[#142019]/65 px-4">
        <SafeAreaView
          edges={["top", "bottom"]}
          className="w-full items-center justify-center"
        >
          <View
            style={{ maxHeight: modalMaxHeight }}
            className="w-full max-w-[480px] overflow-hidden rounded-[30px] bg-white shadow-2xl"
          >
            {/* Decorative top accent */}
            <View className="h-[5px] w-full bg-[#4D6A50]" />

            {/* Fixed header */}
            <View className="flex-row items-center border-b border-[#EEF1ED] px-5 py-5">
              <View className="h-11 w-11 items-center justify-center rounded-2xl bg-[#E7F0E5]">
                <Ionicons
                  name="notifications-outline"
                  size={21}
                  color="#4D6A50"
                />
              </View>

              <View className="ml-3 flex-1">
                <Text className="text-[15px] font-extrabold tracking-tight text-[#202722]">
                  Notification details
                </Text>
                <Text className="mt-0.5 text-[11px] font-medium text-[#929A93]">
                  Your wellness update
                </Text>
              </View>

              <View className="rounded-full bg-[#F5F7F4] px-3 py-1.5">
                <Text className="text-[9px] font-extrabold uppercase tracking-wider text-[#4D6A50]">
                  Niramaya
                </Text>
              </View>
            </View>

            {/* Only the modal content can scroll */}
            <ScrollView
              className="shrink"
              showsVerticalScrollIndicator={false}
              bounces={false}
              overScrollMode="never"
              nestedScrollEnabled
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{
                paddingHorizontal: 21,
                paddingTop: 23,
                paddingBottom: 24,
              }}
            >
              {/* Category and status */}
              <View className="flex-row items-center justify-between gap-3">
                <View
                  className="h-[68px] w-[68px] items-center justify-center rounded-[23px]"
                  style={{ backgroundColor: config.background }}
                >
                  <Ionicons name={config.icon} size={30} color={config.color} />
                </View>

                {/* UPDATED: General and Read/Unread are now horizontal */}
                <View className="flex-1 flex-row items-center justify-end gap-2">
                  <View
                    className="rounded-full px-3.5 py-2"
                    style={{ backgroundColor: config.background }}
                  >
                    <Text
                      className="text-[10px] font-extrabold"
                      style={{ color: config.color }}
                    >
                      {config.label}
                    </Text>
                  </View>

                  <View className="flex-row items-center rounded-full bg-[#F4F5F3] px-3 py-2">
                    <View
                      className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                        notification.isRead ? "bg-[#A3AAA4]" : "bg-[#4D6A50]"
                      }`}
                    />
                    <Text className="text-[10px] font-bold text-[#687169]">
                      {notification.isRead ? "Read" : "Unread"}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Title */}
              <Text className="mt-6 text-[23px] font-extrabold leading-[31px] tracking-[-0.5px] text-[#202722]">
                {notification.title}
              </Text>

              {/* Date */}
              <View className="mt-3 flex-row items-center">
                <Ionicons name="time-outline" size={15} color="#929A93" />
                <Text className="ml-2 flex-1 text-[11px] font-medium text-[#929A93]">
                  {formatDate(notification.createdAt)}
                </Text>
              </View>

              {/* Divider */}
              <View className="my-5 h-px bg-[#EEF1ED]" />

              {/* Message */}
              <View>
                <View className="mb-3 flex-row items-center">
                  <View className="mr-2 h-6 w-6 items-center justify-center rounded-lg bg-[#E7F0E5]">
                    <Ionicons
                      name="document-text-outline"
                      size={13}
                      color="#4D6A50"
                    />
                  </View>
                  <Text className="text-[10px] font-extrabold uppercase tracking-[1px] text-[#687B6B]">
                    Message
                  </Text>
                </View>

                <View className="rounded-[20px] border border-[#EAF0E8] bg-[#F7F9F6] p-4">
                  <Text className="text-[14px] font-medium leading-[24px] text-[#505B52]">
                    {notification.message}
                  </Text>
                </View>
              </View>

              {/* Read status loading */}
              {marking && (
                <View className="mt-4 flex-row items-center rounded-2xl bg-[#F5F8F4] px-4 py-3">
                  <ActivityIndicator size="small" color="#4D6A50" />
                  <Text className="ml-2.5 text-[11px] font-semibold text-[#687169]">
                    Updating notification status...
                  </Text>
                </View>
              )}

              {/* Read status error */}
              {!!readError && (
                <View className="mt-4 rounded-2xl border border-[#F0DEDA] bg-[#FBF3F1] p-4">
                  <View className="flex-row items-center">
                    <Ionicons
                      name="alert-circle-outline"
                      size={19}
                      color="#A75F56"
                    />
                    <Text className="ml-2 flex-1 text-[12px] font-extrabold text-[#92564E]">
                      Unable to update notification
                    </Text>
                  </View>

                  <Text className="mt-2 text-[11px] leading-[18px] text-[#946C66]">
                    {readError}
                  </Text>

                  <Pressable
                    onPress={handleRetry}
                    disabled={marking}
                    className="mt-3 self-start flex-row items-center rounded-xl bg-white px-3.5 py-2.5"
                  >
                    <Ionicons
                      name="refresh-outline"
                      size={15}
                      color="#4D6A50"
                    />
                    <Text className="ml-2 text-[11px] font-extrabold text-[#4D6A50]">
                      Try again
                    </Text>
                  </Pressable>
                </View>
              )}

              {/* Footer note */}
              <View className="mt-6 flex-row items-center justify-center">
                <Ionicons name="leaf-outline" size={15} color="#4D6A50" />
                <Text className="ml-2 text-[10px] font-medium text-[#929A93]">
                  Your wellness journey matters.
                </Text>
              </View>
            </ScrollView>

            {/* Fixed bottom actions */}
            <View className="border-t border-[#EEF1ED] bg-white px-5 pb-5 pt-4">
              {hasAction && (
                <Pressable
                  onPress={() => onOpenAction(notification)}
                  className="mb-3 h-[52px] flex-row items-center justify-center rounded-[17px] bg-[#304A36] active:bg-[#243B29]"
                >
                  <Text className="text-[13px] font-extrabold text-white">
                    View details
                  </Text>
                  <Ionicons
                    name="arrow-forward"
                    size={17}
                    color="#FFFFFF"
                    style={{ marginLeft: 9 }}
                  />
                </Pressable>
              )}

              {/* Main close button */}
              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Close notification details"
                className="h-[52px] flex-row items-center justify-center rounded-[17px] border border-[#E5EAE3] bg-[#F5F7F4] active:bg-[#E9EEE7]"
              >
                <Ionicons
                  name="checkmark-circle-outline"
                  size={18}
                  color="#4D6A50"
                />
                <Text className="ml-2 text-[13px] font-extrabold text-[#304A36]">
                  Close
                </Text>
              </Pressable>

              <Text className="mt-3 text-center text-[9px] font-medium text-[#A1A9A1]">
                Niramaya · Wellness made meaningful
              </Text>
            </View>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}
