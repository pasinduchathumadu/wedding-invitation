// [AI] - START
const WHOLE_NUMBER_PATTERN = /^-?\d+$/;

/**
 * Validates a guest count entered for an RSVP.
 * Returns an error message, or null when the value is a whole number
 * between 1 and maxGuests (inclusive).
 */
export function validateGuestCount(
  value: string | number,
  maxGuests: number
): string | null {
  const text = String(value).trim();

  if (text === "") {
    return "Please enter the number of guests.";
  }

  if (!WHOLE_NUMBER_PATTERN.test(text)) {
    return "Number of guests must be a whole number.";
  }

  const count = Number(text);

  if (count < 1 || count > maxGuests) {
    return maxGuests === 1
      ? "This invitation is for 1 guest."
      : `Number of guests must be between 1 and ${maxGuests}.`;
  }

  return null;
}
// [AI] - END
