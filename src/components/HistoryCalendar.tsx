import { View, Text, Pressable } from "react-native";
import { useTranslation } from "react-i18next";

interface HistoryCalendarProps {
  // TODO Phase 2: Add selectedDate, onSelectDate, doseData props
}

/**
 * Calendar component showing medication history with colored dots.
 * 🟢 Green = all doses taken
 * 🔴 Red = at least one dose missed
 * 🟡 Yellow = partially taken
 */
export function HistoryCalendar(_props: HistoryCalendarProps) {
  const { t } = useTranslation();

  return (
    <View className="rounded-2xl border border-border bg-card p-4">
      <View className="flex-row items-center justify-between mb-4">
        <Pressable className="p-2">
          <Text className="text-foreground text-lg">‹</Text>
        </Pressable>
        <Text className="text-foreground font-semibold text-base">
          {/* TODO: Dynamic month/year */}
          May 2026
        </Text>
        <Pressable className="p-2">
          <Text className="text-foreground text-lg">›</Text>
        </Pressable>
      </View>

      {/* Day headers */}
      <View className="flex-row mb-2">
        {(
          [
            t("calendar.mo"),
            t("calendar.tu"),
            t("calendar.we"),
            t("calendar.th"),
            t("calendar.fr"),
            t("calendar.sa"),
            t("calendar.su"),
          ] as string[]
        ).map((day) => (
          <View key={day} className="flex-1 items-center">
            <Text className="text-muted-foreground text-xs font-medium">
              {day}
            </Text>
          </View>
        ))}
      </View>

      {/* Placeholder grid */}
      <View className="items-center py-8">
        <Text className="text-muted-foreground text-sm">
          {t("history.calendarPlaceholder")}
        </Text>
      </View>
    </View>
  );
}
