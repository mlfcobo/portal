import { addHours } from "date-fns";
import { createParser } from "nuqs/server";

function compareDates(a: Date, b: Date) {
  return a?.valueOf() === b?.valueOf();
}

/**
 * Querystring encoded as an ISO-8601 string (UTC)
 * without the time zone offset, and returned as
 * a Date object.
 *
 * The Date is parsed with assumed time zone of UTC+8,
 */
const OFFSET = 8;
export const parseAsIsoDate = createParser<Date>({
  parse: (v) => {
    const date = new Date(v.slice(0, 10));
    if (Number.isNaN(date.valueOf())) {
      return null;
    }
    return date;
  },
  // adding UTC offset as hours to retain the original selected date
  serialize: (v: Date) => addHours(v, OFFSET).toISOString().slice(0, 10),
  eq: compareDates,
});
