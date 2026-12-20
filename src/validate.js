
const fields = ["title", "city", "date", "capacity"];

function isValidDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function validateEvent(data, requireAll) {
    const errors = [];

    if (data === null || typeof data !== "object" || Array.isArray(data)) {
        return ["Request body must be a JSON object"];
    }

    for (const field of fields) {
        if (!Object.prototype.hasOwnProperty.call(data, field)) {
            if (requireAll) {
                errors.push(`${field} is required`);
            }
            continue;
        }

        const value = data[field];

        if (field === "title" || field === "city") {
            if (typeof value !== "string" || value.trim().length === 0) {
                errors.push(`${field} must be a non-empty string`);
            }
        }

        if (field === "date" && !isValidDate(value)) {
            errors.push("date must be a valid date in YYYY-MM-DD format");
        }

        if (field === "capacity" && (!Number.isInteger(value) || value <= 0)) {
            errors.push("capacity must be a positive integer");
        }
    }

    return errors;
}

function getEventFields(data) {
    const event = {};

    for (const field of fields) {
        if (Object.prototype.hasOwnProperty.call(data, field)) {
            event[field] = data[field];
        }
    }

    return event;
}

module.exports = {
    validateEvent,
    getEventFields
};
