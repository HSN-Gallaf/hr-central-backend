// imports
const express = require("express"); //importing express package
const app = express(); // creates a express application
const dotenv = require("dotenv").config(); //this allows me to use my .env values in this file
const morgan = require("morgan");
const cors = require("cors");
const connectToDB = require("./config/db.js");

// Routes Import
const authRoutes = require("./routes/auth.routes");
const employeeRoutes = require("./routes/employee.routes");
const departmentRoutes = require("./routes/department.routes.js");
const positionRoutes = require("./routes/position.routes.js");
const requestRoutes = require("./routes/request.routes.js");
const preformanceReviewRoutes = require("./routes/preformanceReview.routes.js");
const dashboardRoutes = require("./routes/dashboard.routes.js");
const jobVacancyRoutes = require("./routes/jobVacancy.routes.js");
const interviewRoutes = require("./routes/interview.routes.js");
const candidateRoutes = require("./routes/candidate.routes.js");

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/auth", authRoutes);
app.use("/employees", employeeRoutes);
app.use("/departments", departmentRoutes);
app.use("/positions", positionRoutes);
app.use("/requests", requestRoutes);
app.use("/preformance-reviews", preformanceReviewRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/job-vacancies", jobVacancyRoutes);
app.use("/interviews", interviewRoutes);
app.use("/candidates", candidateRoutes);

// connect to database and listen on Port 3000
async function startServer() {
  const PORT = process.env.PORT || 3000;
  await connectToDB();

  app.listen(PORT, () => {
    console.log(`App is running on port ${PORT}`);
  });
}
startServer();
