import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";
import { getGreeting, formatDate } from "@/lib/utils";

export default function HomeScreen() {
  const { t } = useTranslation();
  const today = new Date();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1 px-5 pt-4">
        {/* Header */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-foreground">
            {getGreeting()} 👋
          </Text>
          <Text className="text-muted-foreground mt-1">
            {formatDate(today, {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </Text>
        </View>

        {/* Today's Medicines Section */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-3">
            {t("home.todaysMedicines")}
          </Text>
          {/* TODO: Render DoseTimeline component with todayDoses */}
          <View className="rounded-2xl border border-border bg-card p-6 items-center">
            <Text className="text-muted-foreground text-center">
              {t("home.noMedicines")}
            </Text>
            <Text className="text-muted-foreground text-center text-sm mt-1">
              {t("home.noMedicinesSubtitle")}
            </Text>
          </View>
        </View>

        {/* Missed Doses Section */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-3">
            {t("home.missedDoses")}
          </Text>
          {/* TODO: Render MissedDoseSummary component with missedDoses */}
          <View className="rounded-2xl border border-border bg-card p-6 items-center">
            <Text className="text-2xl mb-2">🎉</Text>
            <Text className="text-muted-foreground text-center">
              {t("home.allCaughtUp")}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
