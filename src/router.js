
const handlers = require("./handlers");
const { sendError } = require("./utils");

const resourcePath = "/api/events";

async function router(req, res, url) {
    const method = req.method;
    const pathname = url.pathname;

    if (pathname === "/") {
        if (method === "GET") {
            await handlers.getInfo(req, res);
        } else {
            res.setHeader("Allow", "GET");
            sendError(res, 405, "Method not allowed");
        }
        return;
    }

    if (pathname === resourcePath) {
        if (method === "GET") {
            await handlers.getAll(req, res, url);
            return;
        }

        if (method === "POST") {
            await handlers.create(req, res);
            return;
        }

        res.setHeader("Allow", "GET, POST");
        sendError(res, 405, "Method not allowed");
        return;
    }

    const match = pathname.match(/^\/api\/events\/([^/]+)$/);

    if (match) {
        let id;

        try {
            id = decodeURIComponent(match[1]);
        } catch {
            sendError(res, 400, "Invalid event ID");
            return;
        }

        if (method === "GET") {
            await handlers.getOne(req, res, id);
            return;
        }

        if (method === "PUT") {
            await handlers.update(req, res, id, true);
            return;
        }

        if (method === "PATCH") {
            await handlers.update(req, res, id, false);
            return;
        }

        if (method === "DELETE") {
            await handlers.remove(req, res, id);
            return;
        }

        res.setHeader("Allow", "GET, PUT, PATCH, DELETE");
        sendError(res, 405, "Method not allowed");
        return;
    }

    sendError(res, 404, "Route not found");
}

module.exports = router;
