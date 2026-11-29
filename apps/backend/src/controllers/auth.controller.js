const httpStatus = require("http-status");
const { authService } = require("../services");
const catchAsync = require("../utils/catchAsync");
const { clerkClient } = require("../clerk");
const config = require("../config/config");

const loginUser = catchAsync(async (req, res) => {
  const user = await authService.loginUser(req.user);
  res.status(httpStatus.CREATED).send(user);
});

const getCurrentUser = catchAsync(async (req, res) => {
  const email = req.user.email;
  const user = await authService.getCurrentUser(email);
  res.status(httpStatus.OK).send(user);
});

const getDemoToken = catchAsync(async (req, res) => {
  let email = req.query.email;
  if (!email) {
    const role = req.query.role || "doctor";
    email = role === "patient" ? (config.demo.patientEmail || "jinkazamaking34@gmail.com") : (config.demo.doctorEmail || "sachintwotwo222222@gmail.com");
  }
  const { data: [clerkUser] = [] } = await clerkClient.users.getUserList({ emailAddress: [email] });
  if (!clerkUser) {
    return res.status(httpStatus.NOT_FOUND).send({ message: `Account ${email} not found in Clerk` });
  }
  const token = await clerkClient.signInTokens.createSignInToken({ userId: clerkUser.id });
  res.status(httpStatus.OK).send({ url: token.url });
});

module.exports = {
  loginUser,
  getCurrentUser,
  getDemoToken,
};
