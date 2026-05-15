import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";

export default function HistoryScreen() {
  const { t } = useTranslation();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1 px-5 pt-4">
        {/* Header */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-foreground">
            {t("history.title")}
          </Text>
          <Text className="text-muted-foreground mt-1">
            {t("history.subtitle")}
          </Text>
        </View>

        {/* Calendar Section */}
        <View className="mb-6">
          {/* TODO: Render HistoryCalendar component */}
          <View className="rounded-2xl border border-border bg-card p-6 items-center">
            <Text className="text-muted-foreground text-center">
              {t("history.calendarPlaceholder")}
            </Text>
            <Text className="text-muted-foreground text-center text-sm mt-1">
              {t("history.calendarHint")}
            </Text>
          </View>
        </View>

        {/* Selected Day Details */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-3">
            {t("history.dayDetails")}
          </Text>
          {/* TODO: Render DoseDetailSheet for selected day */}
          <View className="rounded-2xl border border-border bg-card p-6 items-center">
            <Text className="text-muted-foreground text-center">
              {t("history.tapToView")}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
