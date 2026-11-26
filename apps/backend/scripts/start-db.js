const { MongoMemoryServer } = require("mongodb-memory-server");
const path = require("path");
const fs = require("fs");
const net = require("net");

const PORT = 27017;
const DB_PATH = path.resolve(__dirname, "../data/db");
const CACHE_DIR = path.resolve(__dirname, "../../../node_modules/.cache/mongodb-memory-server");
process.env.MONGOMS_DOWNLOAD_DIR = CACHE_DIR;

function checkPortInUse(port) {
  return new Promise((resolve) => {
    const client = new net.Socket();
    client.setTimeout(1000);
    client.once("connect", () => {
      client.destroy();
      resolve(true);
    });
    client.once("timeout", () => {
      client.destroy();
      resolve(false);
    });
    client.once("error", () => {
      client.destroy();
      resolve(false);
    });
    client.connect(port, "127.0.0.1");
  });
}

let mongodInstance = null;

async function startDb() {
  const inUse = await checkPortInUse(PORT);
  if (inUse) {
    console.log(`[Database] Port ${PORT} already has a service listening. Assuming MongoDB is active.`);
    return null;
  }

  if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(DB_PATH, { recursive: true });
  }

  console.log(`[Database] Starting persistent local MongoDB on port ${PORT}...`);
  console.log(`[Database] Storage path: ${DB_PATH}`);

  mongodInstance = await MongoMemoryServer.create({
    binary: {
      downloadDir: CACHE_DIR,
    },
    instance: {
      port: PORT,
      dbPath: DB_PATH,
      storageEngine: "wiredTiger",
    },
  });

  const uri = mongodInstance.getUri();
  console.log(`[Database] Local MongoDB is ready at: ${uri}`);
  console.log(`[Database] Database connection string: mongodb://127.0.0.1:${PORT}/arogyam`);

  return mongodInstance;
}

if (require.main === module) {
  startDb()
    .then((inst) => {
      if (!inst) {
        console.log("[Database] Exiting standalone launcher since DB is already reachable.");
        process.exit(0);
      }
      process.on("SIGINT", async () => {
        console.log("[Database] Stopping local MongoDB...");
        await inst.stop();
        process.exit(0);
      });
      process.on("SIGTERM", async () => {
        console.log("[Database] Stopping local MongoDB...");
        await inst.stop();
        process.exit(0);
      });
    })
    .catch((err) => {
      console.error("[Database] Failed to start local MongoDB:", err);
      process.exit(1);
    });
}

module.exports = { startDb };
