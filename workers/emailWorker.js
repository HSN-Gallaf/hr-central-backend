require("dotenv").config();

const { Worker } = require("bullmq");
const redisConnection = require("../config/redis");
const { sendResetLink } = require("../helper/sendResetLink");

const emailWorker = new Worker(
  "email-queue",
  async (job) => {
    if (job.name === "send-reset-link") {
      const { email, rawToken } = job.data;

      await sendResetLink(email, rawToken);
    }
  },
  {
    connection: redisConnection,
  },
);

emailWorker.on("completed", (job) => {
  console.log(`Job ${job.id} completed successfully`);
});

emailWorker.on("failed", (job, err) => {
  console.log(`Job ${job?.id} failed:`, err.message);
});

module.exports = emailWorker;
