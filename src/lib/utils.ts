import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import i18n from "i18next";

/**
 * Merges Tailwind classes with proper conflict resolution.
 * Use this everywhere you combine conditional classNames.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a date string or Date object to a readable format.
 */
export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString(i18n.language, {
    weekday: "short",
    month: "short",
    day: "numeric",
    ...options,
  });
}

/**
 * Format a time string (HH:mm or ISO) to 12-hour format.
 */
export function formatTime(time: string): string {
  // Handle HH:mm format
  const parts = time.split(":");
  if (parts.length >= 2) {
    const hours = parseInt(parts[0], 10);
    const minutes = parts[1];
    const ampm = hours >= 12 ? "PM" : "AM";
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes} ${ampm}`;
  }
  return time;
}

/**
 * Get a localized greeting based on the current hour.
 * Uses i18n translation keys from the "greeting" namespace.
 */
export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return i18n.t("greeting.morning");
  if (hour < 17) return i18n.t("greeting.afternoon");
  return i18n.t("greeting.evening");
}
