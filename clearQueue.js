require("dotenv").config();

const emailQueue = require("./queue/emailQueue");
const redisConnection = require("./config/redis");

(async () => {
  try {
    await emailQueue.obliterate({ force: true });
    console.log("Email queue cleared");
  } catch (err) {
    console.error("Failed to clear queue:", err);
  } finally {
    await emailQueue.close();
    await redisConnection.quit();
    process.exit(0);
  }
})();
