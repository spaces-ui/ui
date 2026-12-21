const minute = 60_000;
const day = 24 * 60 * minute;

// CalendarTime calculates the availability of every hour and every minute in a row.
let cachedFormatter: { timeZone: string; formatter: Intl.DateTimeFormat } | undefined;

function getOffset(timestamp: number, timeZone: string): number {
  if (Number.isNaN(timestamp)) {
    return NaN;
  }

  // Older Intl versions accept only IANA time zone names.
  const offset = /^(?:UTC|GMT)?([+-])(\d{2})(?::?(\d{2}))?$/.exec(timeZone);
  if (offset) {
    return (
      (offset[1] === '-' ? -1 : 1) * (Number(offset[2]) * 60 + Number(offset[3] ?? 0)) * minute
    );
  }

  if (cachedFormatter?.timeZone !== timeZone) {
    try {
      cachedFormatter = {
        timeZone,
        formatter: new Intl.DateTimeFormat('en-GB', {
          timeZone,
          year: 'numeric',
          month: 'numeric',
          day: 'numeric',
          hour: 'numeric',
          minute: 'numeric',
          second: 'numeric',
          hourCycle: 'h23',
        }),
      };
    } catch (error) {
      if (error instanceof RangeError) {
        return NaN;
      }
      throw error;
    }
  }
  const parts: Record<string, number> = {};
  for (const { type, value } of cachedFormatter.formatter.formatToParts(timestamp)) {
    parts[type] = Number(value);
  }
  const local = new Date(timestamp);
  local.setUTCFullYear(parts.year, parts.month - 1, parts.day);
  local.setUTCHours(parts.hour, parts.minute, parts.second);
  return local.getTime() - timestamp;
}

// Keep the original instant for comparing dates and passing to Calendar.
// Local getters are needed to display fields in the selected time zone.
export class TimeZoneDate extends Date {
  private readonly local: Date;

  constructor(date: Date, timeZone: string) {
    const timestamp = date.getTime();
    const offset = getOffset(timestamp, timeZone);
    super(Number.isNaN(offset) ? NaN : timestamp);
    this.local = new Date(timestamp + offset);
  }

  getFullYear() {
    return this.local.getUTCFullYear();
  }

  getMonth() {
    return this.local.getUTCMonth();
  }

  getDate() {
    return this.local.getUTCDate();
  }

  getDay() {
    return this.local.getUTCDay();
  }

  getHours() {
    return this.local.getUTCHours();
  }

  getMinutes() {
    return this.local.getUTCMinutes();
  }

  getSeconds() {
    return this.local.getUTCSeconds();
  }

  getTimezoneOffset() {
    return (this.getTime() - this.local.getTime()) / minute;
  }
}

export function fromWallTime(wallTime: number, timeZone: string): Date {
  // For a repeated hour, pick the first occurrence; for a skipped one, shift
  // the time forward by the transition amount, as the Date constructor does.
  const before = getOffset(wallTime - day, timeZone);
  const candidate = wallTime - before;
  const actual = getOffset(candidate, timeZone);
  if (actual === before) {
    return new Date(candidate);
  }
  const adjusted = wallTime - actual;
  return new Date(getOffset(adjusted, timeZone) === actual ? adjusted : candidate);
}
