export const feature = Object.freeze({
  key: "customer-notifications",
  title: "Add customer notification records",
  description: "Track customer booking updates, appointment reminders, payment notifications, and delivery status.",
  requiredFields: Object.freeze(["id","customerId","message"])
});

export function validateRecord(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return ["A record object is required."];
  }

  const errors = [];

  for (const field of feature.requiredFields) {
    const value = input[field];

    if (
      value === undefined ||
      value === null ||
      String(value).trim() === ""
    ) {
      errors.push(field + " is required.");
    }
  }

  return errors;
}

export function createRecord(input, now = new Date().toISOString()) {
  const errors = validateRecord(input);

  if (errors.length > 0) {
    throw new TypeError(errors.join(" "));
  }

  return Object.freeze({
    ...input,
    featureKey: feature.key,
    createdAt: input.createdAt ?? now,
    updatedAt: now
  });
}

export function summarizeRecords(records = []) {
  const items = Array.isArray(records) ? records : [];
  const statusCounts = Object.create(null);

  for (const item of items) {
    const status = String(item?.status ?? "unspecified");
    statusCounts[status] = (statusCounts[status] ?? 0) + 1;
  }

  return {
    featureKey: feature.key,
    totalRecords: items.length,
    statusCounts
  };
}