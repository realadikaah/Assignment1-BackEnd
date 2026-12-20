function sendJson(res, status, data, headers = {}) {
    res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
        ...headers
    });
    res.end(JSON.stringify(data));
}

function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk;

            if (body.length > 1000000) {
                reject(new Error("Request body is too large"));
                req.destroy();
            }
        });

        req.on("end", () => {
            try {
                const data = JSON.parse(body);

                if (data === null || typeof data !== "object" || Array.isArray(data)) {
                    reject(new Error("Body must be a JSON object"));
                    return;
                }

                resolve(data);
            } catch (error) {
                reject(new Error("Invalid JSON"));
            }
        });

        req.on("error", reject);
    });
}

function sendError(res, status, message, details) {
    const error = {
        status,
        message
    };

    if (details) {
        error.details = details;
    }

    sendJson(res, status, { error });
}

module.exports = {
    sendJson,
    parseBody,
    sendError
};
