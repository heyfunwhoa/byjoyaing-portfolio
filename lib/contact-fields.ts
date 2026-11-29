export const EMAIL_MAX = {
  name: 80,
  email: 120,
  company: 120,
  message: 2000,
  note: 1000,
};

export const contactFields = ["name", "email", "message"] as const;
export type ContactField = (typeof contactFields)[number];
export const minNameLength = 2;
export const minMessageLength = 8;

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function contactFieldError(field: ContactField, rawValue: string) {
  const value = rawValue.trim();
  switch (field) {
    case "name":
      return value.length < minNameLength || value.length > EMAIL_MAX.name
        ? `Enter a name between ${minNameLength} and ${EMAIL_MAX.name} characters.`
        : "";
    case "email":
      return !isEmail(value) || value.length > EMAIL_MAX.email
        ? "Enter a valid email address, such as name@example.com."
        : "";
    case "message":
      return value.length < minMessageLength || value.length > EMAIL_MAX.message
        ? `Write a message between ${minMessageLength} and ${EMAIL_MAX.message} characters.`
        : "";
  }
}
