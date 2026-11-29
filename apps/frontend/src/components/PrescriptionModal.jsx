"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Printer, Download, Stethoscope } from "lucide-react";

export default function PrescriptionModal({ isOpen, onClose, consultation }) {
  if (!consultation) return null;

  const doctor = consultation.doctor || {};
  const patient = consultation.patient || {};
  const prescription = consultation.prescription || {};
  const medicines = prescription.medicines || [];

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      window.print();
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Prescription - ${patient.firstName || "Patient"} ${patient.lastName || ""}</title>
          <style>
            @page { size: A4; margin: 15mm; }
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              color: #1f2937;
              padding: 20px;
              max-width: 800px;
              margin: 0 auto;
            }
            .header {
              border-bottom: 2px solid #059669;
              padding-bottom: 15px;
              margin-bottom: 20px;
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
            }
            .hospital-name {
              font-size: 22px;
              font-weight: 800;
              color: #065f46;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            .doctor-name {
              font-size: 16px;
              font-weight: 700;
              color: #111827;
              margin-top: 4px;
            }
            .doctor-sub {
              font-size: 13px;
              color: #4b5563;
            }
            .meta-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 12px;
              background-color: #f9fafb;
              padding: 12px 16px;
              border-radius: 8px;
              margin-bottom: 24px;
              font-size: 13px;
              border: 1px solid #e5e7eb;
            }
            .meta-item strong {
              color: #374151;
            }
            .rx-title {
              font-size: 26px;
              font-weight: 900;
              color: #059669;
              font-style: italic;
              margin-bottom: 10px;
            }
            .diagnosis-box {
              background: #ecfdf5;
              border-left: 4px solid #059669;
              padding: 10px 14px;
              margin-bottom: 20px;
              border-radius: 0 6px 6px 0;
            }
            .diagnosis-title {
              font-size: 11px;
              text-transform: uppercase;
              font-weight: 700;
              color: #047857;
            }
            .diagnosis-text {
              font-size: 14px;
              font-weight: 600;
              color: #064e3b;
              margin-top: 2px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 25px;
              font-size: 13px;
            }
            th {
              background-color: #f3f4f6;
              color: #374151;
              font-weight: 700;
              text-align: left;
              padding: 8px 12px;
              border-bottom: 2px solid #e5e7eb;
            }
            td {
              padding: 10px 12px;
              border-bottom: 1px solid #e5e7eb;
            }
            .advice-box {
              background-color: #fefce8;
              border: 1px solid #fef08a;
              border-radius: 8px;
              padding: 12px 16px;
              margin-bottom: 40px;
            }
            .advice-title {
              font-size: 12px;
              font-weight: 700;
              color: #854d0e;
              text-transform: uppercase;
              margin-bottom: 4px;
            }
            .advice-text {
              font-size: 13px;
              color: #713f12;
              white-space: pre-wrap;
            }
            .footer {
              display: flex;
              justify-content: space-between;
              align-items: flex-end;
              margin-top: 50px;
              padding-top: 20px;
              border-top: 1px dashed #d1d5db;
            }
            .signature-block {
              text-align: right;
            }
            .sig-line {
              width: 180px;
              border-top: 1px solid #374151;
              margin-bottom: 6px;
              margin-left: auto;
            }
            .sig-text {
              font-size: 13px;
              font-weight: 700;
              color: #111827;
            }
            .verified-badge {
              font-size: 11px;
              color: #059669;
              font-weight: 600;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="hospital-name">${doctor.hospital || "Hospital GMC Patiala"}</div>
              <div class="doctor-name">Dr. ${doctor.firstName || ""} ${doctor.lastName || ""}</div>
              <div class="doctor-sub">${(doctor.degrees || ["MBBS", "MD"]).join(", ")} · ${doctor.specialty || "Generalist"}</div>
            </div>
            <div style="text-align: right;">
              <div style="font-size: 12px; color: #6b7280;">Telemedicine Digital Prescription</div>
              <div style="font-size: 11px; color: #9ca3af; margin-top: 2px;">Consultation ID: ${consultation._id || ""}</div>
            </div>
          </div>

          <div class="meta-grid">
            <div class="meta-item"><strong>Patient Name:</strong> ${patient.firstName || ""} ${patient.lastName || ""}</div>
            <div class="meta-item"><strong>Date:</strong> ${new Date(prescription.prescribedAt || consultation.date || Date.now()).toLocaleDateString([], { month: "long", day: "numeric", year: "numeric" })}</div>
            <div class="meta-item"><strong>Age / Gender:</strong> ${[patient.age ? `${patient.age} yrs` : null, patient.gender].filter(Boolean).join(" · ") || "—"}</div>
            <div class="meta-item"><strong>Contact:</strong> ${patient.phone || "—"}</div>
          </div>

          ${prescription.diagnosis ? `
            <div class="diagnosis-box">
              <div class="diagnosis-title">Clinical Impression / Diagnosis</div>
              <div class="diagnosis-text">${prescription.diagnosis}</div>
            </div>
          ` : ""}

          <div class="rx-title">Rx</div>

          ${medicines.length > 0 ? `
            <table>
              <thead>
                <tr>
                  <th style="width: 5%;">#</th>
                  <th style="width: 35%;">Medicine</th>
                  <th style="width: 20%;">Dosage</th>
                  <th style="width: 20%;">Frequency</th>
                  <th style="width: 20%;">Duration / Notes</th>
                </tr>
              </thead>
              <tbody>
                ${medicines.map((m, idx) => `
                  <tr>
                    <td>${idx + 1}</td>
                    <td><strong>${m.name}</strong></td>
                    <td>${m.dosage || "As directed"}</td>
                    <td>${m.frequency || "—"}</td>
                    <td>${[m.duration, m.instructions].filter(Boolean).join(" · ") || "—"}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          ` : `<p style="font-size: 13px; color: #6b7280; font-style: italic;">No specific medications prescribed.</p>`}

          ${prescription.advice ? `
            <div class="advice-box">
              <div class="advice-title">Advice & Follow-Up Notes</div>
              <div class="advice-text">${prescription.advice}</div>
            </div>
          ` : ""}

          <div class="footer">
            <div class="verified-badge">
              ✓ Digitally signed & verified by ArogyaMitra Telehealth
            </div>
            <div class="signature-block">
              <div class="sig-line"></div>
              <div class="sig-text">Dr. ${doctor.firstName || ""} ${doctor.lastName || ""}</div>
              <div style="font-size: 11px; color: #6b7280;">${doctor.hospital || "Hospital GMC Patiala"}</div>
            </div>
          </div>

          <script>
            window.onload = function() {
              window.print();
            };
          </script>
        </body>
      </html>
    `;

    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[88vh] overflow-y-auto p-6 bg-white rounded-2xl shadow-2xl border border-gray-100">
        <DialogHeader className="border-b pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-700">
              <Stethoscope className="h-6 w-6" />
              <DialogTitle className="text-xl font-bold text-gray-900">
                Medical Prescription
              </DialogTitle>
            </div>
            <Button
              size="sm"
              onClick={handlePrint}
              className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 shadow-sm text-xs font-semibold px-4"
            >
              <Printer className="h-3.5 w-3.5" />
              Download / Print PDF
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-5 pt-3">
          {/* Header Preview */}
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex flex-wrap items-start justify-between gap-3 text-xs">
            <div>
              <h3 className="font-extrabold text-sm text-gray-900 uppercase">
                {doctor.hospital || "Hospital GMC Patiala"}
              </h3>
              <p className="font-semibold text-gray-800 mt-0.5">
                Dr. {doctor.firstName} {doctor.lastName}
              </p>
              <p className="text-gray-500">
                {(doctor.degrees || ["MBBS", "MD"]).join(", ")} · {doctor.specialty || "Generalist"}
              </p>
            </div>
            <div className="sm:text-right text-gray-500">
              <p className="font-medium text-gray-700">Patient: {patient.firstName} {patient.lastName}</p>
              <p>Date: {new Date(prescription.prescribedAt || consultation.date || Date.now()).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })}</p>
              <p className="text-[11px] text-gray-400">Age: {patient.age ? `${patient.age} yrs` : "—"}</p>
            </div>
          </div>

          {/* Diagnosis */}
          {prescription.diagnosis && (
            <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-100">
              <span className="text-[10px] uppercase font-bold text-emerald-700 tracking-wider">
                Diagnosis / Clinical Findings
              </span>
              <p className="font-semibold text-emerald-950 text-sm mt-0.5">
                {prescription.diagnosis}
              </p>
            </div>
          )}

          {/* Medicines */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <span className="text-emerald-700 text-lg font-serif italic">Rx</span> Prescribed Medications
            </h4>
            {medicines.length > 0 ? (
              <div className="overflow-hidden rounded-xl border border-gray-200">
                <table className="w-full text-xs text-left">
                  <thead className="bg-gray-50 text-gray-600 border-b border-gray-200 font-semibold">
                    <tr>
                      <th className="p-2.5">Medicine</th>
                      <th className="p-2.5">Dosage</th>
                      <th className="p-2.5">Frequency</th>
                      <th className="p-2.5">Duration & Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {medicines.map((m, idx) => (
                      <tr key={idx} className="hover:bg-gray-50/50">
                        <td className="p-2.5 font-bold text-gray-900">{m.name}</td>
                        <td className="p-2.5 text-gray-600">{m.dosage || "—"}</td>
                        <td className="p-2.5 text-gray-600">{m.frequency || "—"}</td>
                        <td className="p-2.5 text-gray-600">
                          {[m.duration, m.instructions].filter(Boolean).join(" · ") || "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic">No specific medications prescribed.</p>
            )}
          </div>

          {/* Advice */}
          {prescription.advice && (
            <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-100 text-xs">
              <span className="text-[10px] uppercase font-bold text-amber-700 tracking-wider">
                Doctor's Advice & Instructions
              </span>
              <p className="text-amber-900 whitespace-pre-wrap mt-1">
                {prescription.advice}
              </p>
            </div>
          )}
        </div>

        <div className="flex justify-between items-center pt-4 border-t mt-4">
          <Button variant="outline" size="sm" onClick={onClose} className="text-xs">
            Close
          </Button>
          <Button
            size="sm"
            onClick={handlePrint}
            className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 shadow-sm text-xs font-semibold px-4"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
