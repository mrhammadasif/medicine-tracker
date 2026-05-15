import { View, Text } from "react-native";
import { useTranslation } from "react-i18next";
import type { DoseWithMedicine } from "@/lib/types";
import { MedicineCard } from "./MedicineCard";

interface DoseTimelineProps {
  doses: DoseWithMedicine[];
  onTakeNow?: (doseId: string) => void;
}

/**
 * Vertical timeline of today's doses ordered by scheduled time.
 * Each node shows the medicine card with a connecting line.
 */
export function DoseTimeline({ doses, onTakeNow }: DoseTimelineProps) {
  const { t } = useTranslation();

  if (doses.length === 0) {
    return (
      <View className="rounded-2xl border border-border bg-card p-6 items-center">
        <Text className="text-muted-foreground text-center">
          {t("home.noMedicines")}
        </Text>
        <Text className="text-muted-foreground text-center text-sm mt-1">
          {t("home.noMedicinesSubtitle")}
        </Text>
      </View>
    );
  }

  return (
    <View className="gap-3">
      {doses.map((dose, index) => (
        <View key={dose.id} className="flex-row">
          {/* Timeline connector */}
          <View className="w-8 items-center mr-3">
            {/* Dot */}
            <View
              className={`w-3 h-3 rounded-full mt-5 ${
                dose.status === "taken"
                  ? "bg-green-500"
                  : dose.status === "missed"
                    ? "bg-red-500"
                    : "bg-amber-500"
              }`}
            />
            {/* Line */}
            {index < doses.length - 1 && (
              <View className="w-0.5 flex-1 bg-border mt-1" />
            )}
          </View>

          {/* Card */}
          <View className="flex-1 pb-3">
            <MedicineCard dose={dose} onTakeNow={onTakeNow} />
          </View>
        </View>
      ))}
    </View>
  );
}
