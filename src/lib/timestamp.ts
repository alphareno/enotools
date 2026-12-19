export function relativeTime(date: Date): string {
  const now = Date.now();
  const diffMs = date.getTime() - now;
  const absDiff = Math.abs(diffMs);
  const isPast = diffMs < 0;

  const seconds = Math.floor(absDiff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  let text: string;
  if (seconds < 5) {
    text = "just now";
    return text;
  } else if (seconds < 60) {
    text = `${seconds} seconds`;
  } else if (minutes < 60) {
    text = minutes === 1 ? "1 minute" : `${minutes} minutes`;
  } else if (hours < 24) {
    text = hours === 1 ? "1 hour" : `${hours} hours`;
  } else if (days < 30) {
    text = days === 1 ? "1 day" : `${days} days`;
  } else if (months < 12) {
    text = months === 1 ? "1 month" : `${months} months`;
  } else {
    text = years === 1 ? "1 year" : `${years} years`;
  }

  return isPast ? `${text} ago` : `in ${text}`;
}

export function formatWithTimezone(date: Date, tzOffset: number): string {
  const utc = date.getTime() + date.getTimezoneOffset() * 60000;
  const local = new Date(utc + tzOffset * 3600000);
  return local.toLocaleString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}
