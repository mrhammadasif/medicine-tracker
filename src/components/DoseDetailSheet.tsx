import { View, Text, Image } from "react-native";
import { useTranslation } from "react-i18next";
import type { DoseWithMedicine } from "@/lib/types";
import { formatTime } from "@/lib/utils";

interface DoseDetailSheetProps {
  doses: DoseWithMedicine[];
  date: string;
}

/**
 * Detail view for a selected day showing all doses with photos and location.
 */
export function DoseDetailSheet({ doses, date }: DoseDetailSheetProps) {
  const { t } = useTranslation();

  if (doses.length === 0) {
    return (
      <View className="rounded-2xl border border-border bg-card p-6 items-center">
        <Text className="text-muted-foreground text-center">
          {t("history.noRecords")}
        </Text>
      </View>
    );
  }

  return (
    <View className="gap-3">
      {doses.map((dose) => (
        <View
          key={dose.id}
          className="rounded-2xl border border-border bg-card p-4"
        >
          <View className="flex-row items-start justify-between">
            <View className="flex-1">
              <View className="flex-row items-center gap-2">
                <Text
                  className={`text-sm ${
                    dose.status === "taken" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {dose.status === "taken" ? "✅" : "❌"}
                </Text>
                <Text className="text-foreground font-semibold">
                  {dose.medicine.name}
                </Text>
              </View>
              <Text className="text-muted-foreground text-sm mt-0.5">
                {dose.medicine.dosage} · {formatTime(dose.scheduled_at)}
              </Text>
              {dose.status === "taken" && dose.taken_at && (
                <Text className="text-muted-foreground text-xs mt-1">
                  {t("history.takenAt", { time: formatTime(dose.taken_at) })}
                </Text>
              )}
              {dose.latitude && dose.longitude && (
                <Text className="text-muted-foreground text-xs mt-0.5">
                  📍 {dose.latitude.toFixed(4)}, {dose.longitude.toFixed(4)}
                </Text>
              )}
            </View>

            {/* Photo thumbnail */}
            {dose.photo_base64 && (
              <Image
                source={{ uri: `data:image/jpeg;base64,${dose.photo_base64}` }}
                className="w-16 h-16 rounded-xl ml-3"
                resizeMode="cover"
              />
            )}
          </View>
        </View>
      ))}
    </View>
  );
}
