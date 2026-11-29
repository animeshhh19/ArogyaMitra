"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, FileSignature, Loader2, Stethoscope } from "lucide-react";
import { savePrescription } from "@/services/consultationService";
import { useToast } from "@/hooks";

export default function WritePrescriptionDialog({
  isOpen,
  onClose,
  consultationId,
  patientName,
  doctorName,
  hospitalName,
  onPrescriptionSaved,
  onSkip,
}) {
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [diagnosis, setDiagnosis] = useState("");
  const [advice, setAdvice] = useState("");
  const [medicines, setMedicines] = useState([
    { name: "", dosage: "", frequency: "1-0-1", duration: "5 days", instructions: "After meals" },
  ]);

  const addMedicineRow = () => {
    setMedicines((prev) => [
      ...prev,
      { name: "", dosage: "", frequency: "1-0-1", duration: "5 days", instructions: "After meals" },
    ]);
  };

  const removeMedicineRow = (index) => {
    if (medicines.length <= 1) return;
    setMedicines((prev) => prev.filter((_, i) => i !== index));
  };

  const updateMedicine = (index, field, value) => {
    setMedicines((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const handleSubmit = async () => {
    if (!diagnosis.trim()) {
      toast("Please enter a diagnosis before completing the consultation", "error");
      return;
    }

    const validMedicines = medicines.filter((m) => m.name.trim() !== "");

    setLoading(true);
    try {
      await savePrescription(consultationId, {
        diagnosis: diagnosis.trim(),
        medicines: validMedicines,
        advice: advice.trim(),
      });
      toast("Prescription saved and consultation marked complete!", "success");
      onPrescriptionSaved();
    } catch (err) {
      console.error(err);
      toast(err?.response?.data?.message || "Failed to save prescription", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-6 bg-white rounded-2xl shadow-2xl border border-gray-100">
        <DialogHeader className="border-b pb-4">
          <div className="flex items-center gap-2 text-primary-600">
            <FileSignature className="h-5 w-5" />
            <DialogTitle className="text-xl font-bold text-gray-900">
              Complete Consultation & Write Prescription
            </DialogTitle>
          </div>
          <DialogDescription className="text-xs text-gray-500 mt-1">
            Provide the diagnosis, prescribed medications, and medical advice for {patientName || "the patient"}. A printable PDF prescription will be made available for the patient.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 pt-3">
          {/* Header Context Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-gray-50 rounded-xl border border-gray-100 text-xs">
            <div>
              <span className="text-gray-400">Doctor: </span>
              <span className="font-bold text-gray-800">{doctorName || "Doctor"}</span>
              {hospitalName && <span className="text-gray-500"> ({hospitalName})</span>}
            </div>
            <div>
              <span className="text-gray-400">Patient: </span>
              <span className="font-bold text-gray-800">{patientName || "Patient"}</span>
            </div>
          </div>

          {/* Diagnosis */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
              <Stethoscope className="h-3.5 w-3.5 text-primary-500" />
              Diagnosis / Clinical Impression *
            </Label>
            <Input
              placeholder="e.g. Acute Viral Bronchitis, Hypertension Stage 1"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              className="text-sm font-medium"
            />
          </div>

          {/* Medicines Table */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                Prescribed Medicines (Rx)
              </Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addMedicineRow}
                className="h-7 text-xs flex items-center gap-1 text-primary-600 border-primary-200 hover:bg-primary-50"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Medicine
              </Button>
            </div>

            <div className="space-y-2">
              {medicines.map((med, index) => (
                <div
                  key={index}
                  className="grid grid-cols-12 gap-2 p-2.5 bg-gray-50/80 rounded-xl border border-gray-200 items-center text-xs"
                >
                  <div className="col-span-12 sm:col-span-4">
                    <Input
                      placeholder="Medicine Name (e.g. Paracetamol)"
                      value={med.name}
                      onChange={(e) => updateMedicine(index, "name", e.target.value)}
                      className="h-8 text-xs bg-white"
                    />
                  </div>
                  <div className="col-span-4 sm:col-span-2">
                    <Input
                      placeholder="Dosage (500mg)"
                      value={med.dosage}
                      onChange={(e) => updateMedicine(index, "dosage", e.target.value)}
                      className="h-8 text-xs bg-white"
                    />
                  </div>
                  <div className="col-span-4 sm:col-span-2">
                    <Input
                      placeholder="Freq (1-0-1)"
                      value={med.frequency}
                      onChange={(e) => updateMedicine(index, "frequency", e.target.value)}
                      className="h-8 text-xs bg-white"
                    />
                  </div>
                  <div className="col-span-4 sm:col-span-2">
                    <Input
                      placeholder="Duration (5 days)"
                      value={med.duration}
                      onChange={(e) => updateMedicine(index, "duration", e.target.value)}
                      className="h-8 text-xs bg-white"
                    />
                  </div>
                  <div className="col-span-10 sm:col-span-2">
                    <Input
                      placeholder="Instructions"
                      value={med.instructions}
                      onChange={(e) => updateMedicine(index, "instructions", e.target.value)}
                      className="h-8 text-xs bg-white"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-12 flex justify-end">
                    {medicines.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeMedicineRow(index)}
                        className="h-7 w-7 text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Advice / Instructions */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
              Doctor's Advice & Follow-Up Instructions
            </Label>
            <textarea
              rows={3}
              placeholder="e.g. Drink warm fluids, avoid cold exposure. Return for review in 5 days if symptoms persist."
              value={advice}
              onChange={(e) => setAdvice(e.target.value)}
              className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
            />
          </div>
        </div>

        <DialogFooter className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 border-t mt-4">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={loading}
            onClick={onSkip}
            className="text-xs text-gray-500 hover:text-gray-700"
          >
            Leave Without Prescription
          </Button>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={loading}
              onClick={onClose}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button
              type="button"
              size="sm"
              disabled={loading}
              onClick={handleSubmit}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center gap-1.5 text-xs px-4"
            >
              {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <FileSignature className="h-3.5 w-3.5" />}
              Save Prescription & Complete
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
