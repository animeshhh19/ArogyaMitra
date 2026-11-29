const catchAsync = require("../utils/catchAsync");
const { consultationService } = require("../services");
const httpStatus = require("http-status");
const getCurrentUser = require("../utils/getCurrentUser");
const assertSelf = require("../utils/assertSelf");

const createConsultation = catchAsync(async (req, res) => {
  const user = await getCurrentUser(req);
  const consultation = await consultationService.createFreeConsultation(
    user,
    req.body,
  );
  res.status(httpStatus.CREATED).send(consultation);
});

const completeConsultation = catchAsync(async (req, res) => {
  const user = await getCurrentUser(req);
  const consultation = await consultationService.completeConsultation(
    req.params.id,
    user,
  );
  res.status(httpStatus.OK).send(consultation);
});

const savePrescription = catchAsync(async (req, res) => {
  const user = await getCurrentUser(req);
  const consultation = await consultationService.savePrescription(
    req.params.id,
    user,
    req.body,
  );
  res.status(httpStatus.OK).send(consultation);
});

const getConsultationById = catchAsync(async (req, res) => {
  const user = await getCurrentUser(req);
  const consultation = await consultationService.getConsultationById(
    req.params.id,
    user,
  );
  res.status(httpStatus.OK).send(consultation);
});

const getPatientAiReport = catchAsync(async (req, res) => {
  const user = await getCurrentUser(req);
  const report = await consultationService.getPatientAiTriageReport(
    req.params.id,
    user,
  );
  res.status(httpStatus.OK).send(report || { message: "No AI triage report found for this patient" });
});

const getPatientConsultations = catchAsync(async (req, res) => {
  const user = await getCurrentUser(req);
  assertSelf(user, req.params.patientId);
  const consultations = await consultationService.getPatientConsultations(
    req.params.patientId,
  );
  res.status(httpStatus.OK).send(consultations);
});

const getDoctorConsultations = catchAsync(async (req, res) => {
  const user = await getCurrentUser(req);
  assertSelf(user, req.params.doctorId);
  const consultations = await consultationService.getDoctorConsultations(
    req.params.doctorId,
  );
  res.status(httpStatus.OK).send(consultations);
});

module.exports = {
  createConsultation,
  completeConsultation,
  savePrescription,
  getConsultationById,
  getPatientAiReport,
  getPatientConsultations,
  getDoctorConsultations,
};
