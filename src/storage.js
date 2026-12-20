const fs = require("fs/promises");
const path = require("path");

const dataFile = path.join(__dirname, "..", "data", "events.json");

async function readAll() {
    try {
        const content = await fs.readFile(dataFile, "utf8");
        return JSON.parse(content);
    } catch (error) {
        if (error.code === "ENOENT") {
            await fs.mkdir(path.dirname(dataFile), { recursive: true });
            await fs.writeFile(dataFile, "[]", "utf8");
            return [];
        }

        throw error;
    }
}

async function writeAll(records) {
    await fs.mkdir(path.dirname(dataFile), { recursive: true });
    await fs.writeFile(dataFile, JSON.stringify(records, null, 4), "utf8");
}

module.exports = {
    readAll,
    writeAll
};
