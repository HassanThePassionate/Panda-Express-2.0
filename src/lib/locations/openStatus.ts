type HoursEntry = {
  day?: string;
  openTime?: string;
  closeTime?: string;
  isClosed?: boolean;
};

function parseTimeValue(value?: string): number | null {
  if (!value) {
    return null;
  }

  const cleaned = value.trim().toUpperCase();
  const match = cleaned.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?$/);

  if (!match) {
    return null;
  }

  let hours = Number(match[1]);
  const minutes = Number(match[2] || "0");
  const period = match[3];

  if (period === "PM" && hours !== 12) {
    hours += 12;
  }
  if (period === "AM" && hours === 12) {
    hours = 0;
  }

  if (hours > 23 || minutes > 59) {
    return null;
  }

  return hours * 60 + minutes;
}

export function getLocationOpenStatus(
  hours?: HoursEntry[],
  status?: string,
  now: Date = new Date(),
): boolean {
  if (status === "closed" || status === "temporarily-closed") {
    return false;
  }

  const dayName = now.toLocaleDateString("en-US", { weekday: "long" });
  const todayHours = hours?.find((entry) => entry.day === dayName);

  if (!todayHours || todayHours.isClosed) {
    return false;
  }

  const openMinutes = parseTimeValue(todayHours.openTime);
  const closeMinutes = parseTimeValue(todayHours.closeTime);

  if (openMinutes === null || closeMinutes === null) {
    return false;
  }

  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  if (closeMinutes <= openMinutes) {
    return currentMinutes >= openMinutes || currentMinutes < closeMinutes;
  }

  return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
}
