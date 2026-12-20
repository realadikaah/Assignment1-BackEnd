const crypto = require("crypto");
const { readAll, writeAll } = require("./storage");
const { validateEvent, getEventFields } = require("./validate");
const { sendJson, parseBody, sendError } = require("./utils");

const resourcePath = "/api/events";

async function getInfo(req, res) {
    sendJson(res, 200, {
        name: "Adilzhan Tolegen",
        group: "SE-2538",
        variant: 5,
        resource: "Events",
        endpoints: [
            "GET /",
            "GET /api/events",
            "GET /api/events/:id",
            "POST /api/events",
            "PUT /api/events/:id",
            "PATCH /api/events/:id",
            "DELETE /api/events/:id"
        ]
    });
}

async function getAll(req, res, url) {
    const records = await readAll();
    const city = url.searchParams.get("city");

    let result = records;

    if (city !== null) {
        result = records.filter(event =>
            event.city.toLowerCase() === city.toLowerCase()
        );
    }

    sendJson(res, 200, {
        count: result.length,
        data: result
    });
}

async function getOne(req, res, id) {
    const records = await readAll();
    const event = records.find(item => item.id === id);

    if (!event) {
        sendError(res, 404, "Event not found");
        return;
    }

    sendJson(res, 200, { data: event });
}

async function create(req, res) {
    let body;

    try {
        body = await parseBody(req);
    } catch (error) {
        sendError(res, 400, error.message);
        return;
    }

    const errors = validateEvent(body, true);

    if (errors.length > 0) {
        sendError(res, 400, "Validation failed", errors);
        return;
    }

    const records = await readAll();
    const now = new Date().toISOString();
    const event = {
        id: crypto.randomUUID(),
        ...getEventFields(body),
        createdAt: now,
        updatedAt: now
    };

    records.push(event);
    await writeAll(records);

    sendJson(res, 201, { data: event }, {
        Location: `${resourcePath}/${event.id}`
    });
}

async function update(req, res, id, replace) {
    const records = await readAll();
    const index = records.findIndex(item => item.id === id);

    if (index === -1) {
        sendError(res, 404, "Event not found");
        return;
    }

    let body;

    try {
        body = await parseBody(req);
    } catch (error) {
        sendError(res, 400, error.message);
        return;
    }

    const errors = validateEvent(body, replace);

    if (errors.length > 0) {
        sendError(res, 400, "Validation failed", errors);
        return;
    }

    const current = records[index];
    const updatedFields = getEventFields(body);

    const event = replace
        ? {
            id: current.id,
            ...updatedFields,
            createdAt: current.createdAt,
            updatedAt: new Date().toISOString()
        }
        : {
            ...current,
            ...updatedFields,
            updatedAt: new Date().toISOString()
        };

    records[index] = event;
    await writeAll(records);

    sendJson(res, 200, { data: event });
}

async function remove(req, res, id) {
    const records = await readAll();
    const index = records.findIndex(item => item.id === id);

    if (index === -1) {
        sendError(res, 404, "Event not found");
        return;
    }

    records.splice(index, 1);
    await writeAll(records);

    res.writeHead(204);
    res.end();
}

module.exports = {
    getInfo,
    getAll,
    getOne,
    create,
    update,
    remove
};
