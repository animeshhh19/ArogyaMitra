"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  AlertTriangle,
  Clock,
  FileText,
  Stethoscope,
  Loader2,
} from "lucide-react";
import { getPatientAiReport } from "@/services/consultationService";

export default function AiTriageModal({ isOpen, onClose, consultationId }) {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen && consultationId) {
      setLoading(true);
      setError(null);
      getPatientAiReport(consultationId)
        .then((res) => {
          setReport(res.data);
        })
        .catch((err) => {
          console.error("Failed to load AI triage report:", err);
          setError("No AI triage records found for this patient.");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [isOpen, consultationId]);

  // Extract structured triage data from tool invocations if available
  const messages = report?.messages || [];
  const toolCalls = messages.flatMap((m) => m.toolInvocations || []);
  const symptomChecker = toolCalls.find((t) => t.toolName === "symptom_checker");

  // Get symptoms list
  const symptoms = symptomChecker?.input?.symptoms || [];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto p-6 bg-white rounded-2xl shadow-2xl border border-gray-100">
        <DialogHeader className="border-b pb-4">
          <div className="flex items-center gap-2 text-primary-600">
            <Sparkles className="h-5 w-5" />
            <DialogTitle className="text-xl font-bold text-gray-900">
              AI Pre-Consultation Triage Summary
            </DialogTitle>
          </div>
          <DialogDescription className="text-xs text-gray-500 mt-1">
            Clinical pre-assessment automatically compiled from the patient's interaction with the AI health assistant.
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
            <p className="text-sm text-gray-500">Retrieving patient AI consultation data...</p>
          </div>
        ) : error || !report ? (
          <div className="py-8 text-center text-gray-500 space-y-2">
            <FileText className="h-10 w-10 text-gray-300 mx-auto" />
            <p className="font-medium text-sm text-gray-600">No AI Pre-Triage Data Available</p>
            <p className="text-xs text-gray-400">The patient did not complete an AI symptom check prior to this consultation.</p>
          </div>
        ) : (
          <div className="space-y-5 pt-3">
            {/* Triage Overview Banner */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 flex items-start gap-3">
              <Stethoscope className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">Topic / Chief Concern</span>
                <h4 className="text-sm font-semibold text-gray-900">{report.title || "Patient Medical Assessment"}</h4>
                <p className="text-xs text-gray-600">
                  Last updated: {new Date(report.updatedAt || Date.now()).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>

            {/* Extracted Symptoms */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Reported Symptoms ({symptoms.length > 0 ? symptoms.length : "General Discussion"})
              </h4>
              {symptoms.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {symptoms.map((s, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-gray-50 border border-gray-100 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-gray-900 capitalize">{s.name}</span>
                        {s.severity && (
                          <Badge variant={s.severity === "severe" ? "destructive" : "secondary"} className="text-[10px] capitalize">
                            {s.severity}
                          </Badge>
                        )}
                      </div>
                      {s.duration && <p className="text-gray-500">Duration: {s.duration}</p>}
                      {s.location && <p className="text-gray-500">Location: {s.location}</p>}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-500 italic bg-gray-50 p-3 rounded-lg">
                  Patient described general symptoms through conversational chat without formal symptom checker tool invocation.
                </p>
              )}
            </div>

            {/* Recent Conversation Log Extract */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-primary-500" />
                Patient's Inquiries & AI Guidance
              </h4>
              <div className="max-h-60 overflow-y-auto space-y-2.5 p-3 rounded-xl bg-gray-50/80 border border-gray-100 text-xs">
                {messages.slice(-6).map((msg, idx) => (
                  <div key={idx} className={`p-2.5 rounded-lg ${msg.role === "user" ? "bg-primary-50 text-primary-900 border border-primary-100 ml-4" : "bg-white text-gray-800 border border-gray-200 mr-4"}`}>
                    <span className="font-bold block text-[10px] uppercase text-gray-400 mb-0.5">
                      {msg.role === "user" ? "Patient" : "AI Assistant"}
                    </span>
                    <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-4 border-t mt-4">
          <Button variant="outline" size="sm" onClick={onClose}>
            Close Report
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
