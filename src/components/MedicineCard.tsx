import { View, Text, Pressable } from "react-native";
import { useTranslation } from "react-i18next";
import type { DoseWithMedicine } from "@/lib/types";
import { formatTime } from "@/lib/utils";

interface MedicineCardProps {
  dose: DoseWithMedicine;
  onTakeNow?: (doseId: string) => void;
}

/**
 * Card displaying a single medicine dose with status and action button.
 * Shows medicine name, dosage, scheduled time, and status badge.
 */
export function MedicineCard({ dose, onTakeNow }: MedicineCardProps) {
  const { t } = useTranslation();

  const statusColors = {
    taken: "bg-green-500/10 border-green-500/20",
    missed: "bg-red-500/10 border-red-500/20",
    pending: "bg-card border-border",
  };

  const statusBadge = {
    taken: { text: t("home.taken"), color: "text-green-600" },
    missed: { text: t("home.missed"), color: "text-red-600" },
    pending: { text: t("home.pending"), color: "text-amber-600" },
  };

  const status = statusBadge[dose.status];

  return (
    <View
      className={`rounded-2xl border p-4 ${statusColors[dose.status]}`}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-1">
          <Text className="text-base font-semibold text-foreground">
            {dose.medicine.name}
          </Text>
          <Text className="text-sm text-muted-foreground mt-0.5">
            {dose.medicine.dosage}
            {dose.medicine.instructions
              ? ` · ${dose.medicine.instructions}`
              : ""}
          </Text>
          <Text className="text-xs text-muted-foreground mt-1">
            {formatTime(dose.scheduled_at)}
          </Text>
        </View>

        <View className="items-end gap-2">
          <Text className={`text-sm font-medium ${status.color}`}>
            {status.text}
          </Text>
          {dose.status === "pending" && onTakeNow && (
            <Pressable
              onPress={() => onTakeNow(dose.id)}
              className="bg-primary rounded-xl px-4 py-2 active:opacity-80"
            >
              <Text className="text-primary-foreground font-semibold text-sm">
                {t("home.takeNow")}
              </Text>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}
