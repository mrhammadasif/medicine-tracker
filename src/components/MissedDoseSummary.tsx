import { View, Text, ScrollView } from "react-native";
import { useTranslation } from "react-i18next";
import type { DoseWithMedicine } from "@/lib/types";
import { formatDate, formatTime } from "@/lib/utils";

interface MissedDoseSummaryProps {
  doses: DoseWithMedicine[];
}

/**
 * Horizontal scrollable list of missed doses.
 * Shows "All caught up!" when there are no missed doses.
 */
export function MissedDoseSummary({ doses }: MissedDoseSummaryProps) {
  const { t } = useTranslation();

  if (doses.length === 0) {
    return (
      <View className="rounded-2xl border border-border bg-card p-6 items-center">
        <Text className="text-2xl mb-2">🎉</Text>
        <Text className="text-muted-foreground text-center">
          {t("home.allCaughtUp")}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="gap-3"
    >
      {doses.map((dose) => (
        <View
          key={dose.id}
          className="w-44 rounded-2xl border border-red-500/20 bg-red-500/5 p-4"
        >
          <Text className="text-red-500 text-xs font-medium mb-1">
            {t("home.missedLabel")}
          </Text>
          <Text className="text-foreground font-semibold text-sm">
            {dose.medicine.name}
          </Text>
          <Text className="text-muted-foreground text-xs mt-0.5">
            {dose.medicine.dosage}
          </Text>
          <Text className="text-muted-foreground text-xs mt-1">
            {formatDate(dose.scheduled_at)} · {formatTime(dose.scheduled_at)}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}
