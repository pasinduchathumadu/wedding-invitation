import type { Invitation } from "../types/invitation";
// [AI] - START
// Appends "& Family" unless the name already says so
// (e.g. "Thilina Aiya Family"), to avoid "Family & Family".
function addressee(i: Invitation) {
  const name = i.displayName.trim();
  if (i.invitationType === "family" && !/\bfamily\b/i.test(name)) {
    return `${name} & Family`;
  }
  return name;
}

export function greeting(i: Invitation) {
  return `Dear ${addressee(i)},`;
}
// [AI] - END
export function description(i: Invitation) {
  return i.invitationType === "family"
    ? "We would be delighted to celebrate this special day with you and your family."
    : i.invitationType === "couple"
      ? "We would be delighted to celebrate this special day with both of you."
      : "We would be delighted to have you with us on our special day.";
}
