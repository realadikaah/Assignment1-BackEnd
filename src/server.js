const http = require("http");
const { URL } = require("url");
const router = require("./router");
const { sendError } = require("./utils");

const port = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const start = Date.now();

    res.on("finish", () => {
        const date = new Date().toISOString();
        const duration = Date.now() - start;
        console.log(`[${date}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`);
    });

    try {
        const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
        await router(req, res, url);
    } catch (error) {
        if (!res.headersSent) {
            sendError(res, 500, "Internal server error");
        } else if (!res.writableEnded) {
            res.end();
        }
    }
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
