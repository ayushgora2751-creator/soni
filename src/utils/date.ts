// Date Utilities for Couples
import { differenceInDays, differenceInHours, differenceInMinutes, format, parseISO, isSameDay } from 'date-fns';

export function daysTogether(anniversaryDateString?: string | null): number {
  if (!anniversaryDateString) return 0;
  try {
    const start = parseISO(anniversaryDateString);
    const diff = differenceInDays(new Date(), start);
    return diff >= 0 ? diff : 0;
  } catch {
    return 0;
  }
}

export function daysUntilNextAnniversary(anniversaryDateString?: string | null): number {
  if (!anniversaryDateString) return 0;
  try {
    const date = parseISO(anniversaryDateString);
    const now = new Date();
    const currentYear = now.getFullYear();

    let next = new Date(currentYear, date.getMonth(), date.getDate());
    if (next < now && !isSameDay(next, now)) {
      next = new Date(currentYear + 1, date.getMonth(), date.getDate());
    }

    return Math.max(0, differenceInDays(next, now));
  } catch {
    return 0;
  }
}

export function formatFriendlyDate(dateString: string, formatPattern = 'MMMM d, yyyy'): string {
  try {
    return format(parseISO(dateString), formatPattern);
  } catch {
    return dateString;
  }
}

export function formatRelativeTime(dateString: string): string {
  try {
    const date = parseISO(dateString);
    const now = new Date();
    const minutes = differenceInMinutes(now, date);
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = differenceInHours(now, date);
    if (hours < 24) return `${hours}h ago`;
    const days = differenceInDays(now, date);
    if (days < 7) return `${days}d ago`;
    return format(date, 'MMM d');
  } catch {
    return '';
  }
}
