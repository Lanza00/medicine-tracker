import type { Settings, Slot } from "./types";

/** Every dose time of day, in the order they happen. */
export const SLOTS: Slot[] = ["AM", "NOON", "PM", "NIGHT"];

export const SLOT_INFO: Record<
  Slot,
  { label: string; short: string; emoji: string; setting: keyof Omit<Settings, "reminders_enabled">; defaultTime: string }
> = {
  AM: { label: "Morning", short: "Morn", emoji: "☀️", setting: "am_time", defaultTime: "08:00" },
  NOON: { label: "Afternoon", short: "Aft", emoji: "🌤️", setting: "noon_time", defaultTime: "14:00" },
  PM: { label: "Evening", short: "Eve", emoji: "🌙", setting: "pm_time", defaultTime: "20:00" },
  NIGHT: { label: "Night", short: "Night", emoji: "🌌", setting: "night_time", defaultTime: "23:00" },
};

export const SLOT_ORDER: Record<Slot, number> = { AM: 0, NOON: 1, PM: 2, NIGHT: 3 };

export function isSlot(v: unknown): v is Slot {
  return typeof v === "string" && (SLOTS as string[]).includes(v);
}

/** The reminder time (HH:MM) for a slot, falling back to its default. */
export function slotTime(settings: Settings, slot: Slot): string {
  return settings[SLOT_INFO[slot].setting] || SLOT_INFO[slot].defaultTime;
}

export const DEFAULT_SETTINGS: Settings = {
  am_time: SLOT_INFO.AM.defaultTime,
  noon_time: SLOT_INFO.NOON.defaultTime,
  pm_time: SLOT_INFO.PM.defaultTime,
  night_time: SLOT_INFO.NIGHT.defaultTime,
  reminders_enabled: true,
};
