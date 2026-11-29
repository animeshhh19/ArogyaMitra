"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import {
  useChat,
  useDataChannel,
  useRemoteParticipants,
} from "@livekit/components-react";
import { useToast } from "@/hooks";
import { completeConsultation, getConsultationById } from "@/services/consultationService";

import CompleteDialog from "./CompleteDialog";
import LeaveDialog from "./LeaveDialog";
import AiTriageModal from "./AiTriageModal";
import WritePrescriptionDialog from "./WritePrescriptionDialog";
import Player from "./Player";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

import {
  Send,
  ChevronRight,
  PhoneOff,
  MessagesSquare,
  Sparkles,
  FileSignature,
} from "lucide-react";

const CONTROL_TOPIC = "consultation";
const encoder = new TextEncoder();
const decoder = new TextDecoder();

const formatTime = (timestamp) => {
  const date = new Date(timestamp);
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
};

export default function ConsultationRoom({ consultationId, user }) {
  const message = useRef();
  const toast = useToast();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [chatVisible, setChatVisible] = useState(true);

  const [consultationData, setConsultationData] = useState(null);
  const [isOpenLeave, setIsOpenLeave] = useState(false);
  const [isOpenComplete, setIsOpenComplete] = useState(false);
  const [isOpenTriage, setIsOpenTriage] = useState(false);
  const [isOpenPrescription, setIsOpenPrescription] = useState(false);

  const isDoctor = user?.role === "doctor";
  const isPatient = user?.role === "patient";

  useEffect(() => {
    if (consultationId) {
      getConsultationById(consultationId)
        .then((res) => setConsultationData(res.data))
        .catch((err) => console.error("Could not fetch consultation data:", err));
    }
  }, [consultationId]);

  const onOpenLeave = () => {
    if (isDoctor) {
      setIsOpenPrescription(true);
    } else {
      setIsOpenLeave(true);
    }
  };
  const onCloseLeave = () => setIsOpenLeave(false);

  const { chatMessages, send: sendChat } = useChat();
  const remoteParticipants = useRemoteParticipants();

  const { send: sendControl } = useDataChannel(CONTROL_TOPIC, async (msg) => {
    try {
      const { type } = JSON.parse(decoder.decode(msg.payload));
      if (type === "ended") {
        // Refetch latest consultation with saved prescription for the patient
        if (consultationId) {
          const res = await getConsultationById(consultationId).catch(() => null);
          if (res?.data) setConsultationData(res.data);
        }
        setIsOpenComplete(true);
      }
    } catch {}
  });

  const sendMessage = async () => {
    const text = message.current?.value?.trim();
    if (!text) return;
    message.current.value = "";
    try {
      await sendChat(text);
    } catch (err) {
      console.error("[Consultation] failed to send message:", err);
      message.current.value = text;
    }
  };

  const exitRoom = () => {
    queryClient.invalidateQueries({ queryKey: ["consultations"] });
    router.push("/");
  };

  const handlePrescriptionSaved = async () => {
    setIsOpenPrescription(false);
    await sendControl(encoder.encode(JSON.stringify({ type: "ended" })), {
      reliable: true,
    }).catch(() => {});
    exitRoom();
  };

  const leaveConsultation = async () => {
    try {
      await completeConsultation(consultationId);
    } catch (err) {
      toast(
        err.response?.data?.message || "Could not end consultation",
        "error",
      );
      return;
    }
    await sendControl(encoder.encode(JSON.stringify({ type: "ended" })), {
      reliable: true,
    }).catch(() => {});
    exitRoom();
  };

  const toggleChat = () => setChatVisible((prev) => !prev);

  // Presence shown in the header is always the *other* participant.
  const remotePeer = remoteParticipants[0];
  const peer = {
    name: remotePeer ? remotePeer.name || remotePeer.identity : undefined,
    label: isPatient ? "Doctor" : "Patient",
    prefix: isPatient ? "Dr " : "",
    image: isPatient
      ? "/assets/avatar-doctor.jpg"
      : "/assets/avatar-patient.png",
    fallback: isPatient ? "D" : "P",
  };
  const peerOnline = Boolean(peer.name);

  const patientName = consultationData?.patient
    ? `${consultationData.patient.firstName || ""} ${consultationData.patient.lastName || ""}`.trim()
    : "Patient";

  const doctorName = consultationData?.doctor
    ? `Dr. ${consultationData.doctor.firstName || ""} ${consultationData.doctor.lastName || ""}`.trim()
    : "Doctor";

  return (
    <>
      <CompleteDialog
        onClose={exitRoom}
        isOpen={isOpenComplete}
        consultationId={consultationId}
        consultationData={consultationData}
      />

      <LeaveDialog
        onClose={onCloseLeave}
        leaveConsultation={leaveConsultation}
        isOpen={isOpenLeave}
      />

      {isDoctor && (
        <>
          <AiTriageModal
            isOpen={isOpenTriage}
            onClose={() => setIsOpenTriage(false)}
            consultationId={consultationId}
          />

          <WritePrescriptionDialog
            isOpen={isOpenPrescription}
            onClose={() => setIsOpenPrescription(false)}
            consultationId={consultationId}
            patientName={patientName}
            doctorName={doctorName}
            hospitalName={consultationData?.doctor?.hospital}
            onPrescriptionSaved={handlePrescriptionSaved}
            onSkip={leaveConsultation}
          />
        </>
      )}

      {/* Top bar: peer presence + live status + doctor actions + leave */}
      <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary-100 bg-white/80 px-4 py-3 shadow-sm backdrop-blur">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative shrink-0">
            <Avatar className="h-11 w-11 ring-2 ring-primary-100">
              <AvatarImage src={peer.image} alt={peer.label} />
              <AvatarFallback>{peer.fallback}</AvatarFallback>
            </Avatar>
            <span
              className={`absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white ${
                peerOnline ? "bg-green-500" : "bg-gray-300"
              }`}
            >
              {peerOnline && (
                <span className="absolute inset-0 rounded-full bg-green-500 animate-ping" />
              )}
            </span>
          </div>
          <div className="min-w-0">
            {peerOnline ? (
              <>
                <p className="truncate text-sm font-semibold text-primary-900">
                  {peer.prefix}
                  {peer.name}
                </p>
                <p className="text-xs font-medium text-green-600">Online</p>
              </>
            ) : (
              <>
                <p className="truncate text-sm font-semibold text-primary-900">
                  {peer.label}
                </p>
                <p className="text-xs text-gray-400">Waiting to join...</p>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          {/* Live indicator */}
          <div className="hidden sm:flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
            </span>
            <span className="text-xs font-semibold text-primary-700">
              Live Consultation
            </span>
          </div>

          {/* Doctor-only Action: View AI Triage Report */}
          {isDoctor && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsOpenTriage(true)}
              className="gap-1.5 rounded-full border-indigo-200 text-indigo-700 hover:bg-indigo-50 text-xs font-semibold shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              <span className="hidden md:inline">Patient</span> AI Triage
            </Button>
          )}

          {/* Doctor-only Action: Write Prescription */}
          {isDoctor && (
            <Button
              size="sm"
              onClick={() => setIsOpenPrescription(true)}
              className="gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm"
            >
              <FileSignature className="h-3.5 w-3.5" />
              Prescription
            </Button>
          )}

          <Button
            size="sm"
            variant="destructive"
            className="gap-1.5 rounded-full px-4 text-white shadow-sm text-xs font-semibold"
            onClick={onOpenLeave}
          >
            <PhoneOff className="h-3.5 w-3.5" />
            End Call
          </Button>
        </div>
      </header>

      <div className="flex flex-1 min-h-0 w-full gap-4 justify-center">
        <div
          className={`w-full h-full ${
            chatVisible ? "hidden md:block" : "block"
          }`}
        >
          <Player chatVisible={chatVisible} setChatVisible={setChatVisible} />
        </div>
        <div
          className={`${
            chatVisible ? "flex" : "hidden"
          } w-full md:w-[420px] flex-col rounded-2xl border border-primary-100 bg-white shadow-sm overflow-hidden h-full`}
        >
          {/* Chat header */}
          <div className="flex items-center justify-between gap-2 border-b border-primary-100 bg-primary-50/60 px-4 py-3">
            <div className="flex items-center gap-2 text-primary-800">
              <MessagesSquare className="h-5 w-5" />
              <span className="text-sm font-semibold">Chat</span>
            </div>
            <button
              type="button"
              onClick={toggleChat}
              aria-label="Hide chat"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-primary-700 hover:bg-primary-100 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {chatMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center text-primary-400 text-sm">
                <MessagesSquare className="w-10 h-10 mb-2 stroke-1" />
                <p>No messages yet</p>
                <p className="text-xs text-primary-300">
                  Send a message to start the conversation.
                </p>
              </div>
            ) : (
              chatMessages.map((msg) => {
                const isMe = msg.from?.identity === String(user?._id);
                return (
                  <div
                    key={msg.id || msg.timestamp}
                    className={`flex flex-col ${
                      isMe ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                        isMe
                          ? "bg-primary-600 text-white rounded-br-sm"
                          : "bg-primary-50 text-primary-900 rounded-bl-sm"
                      }`}
                    >
                      <p className="break-words">{msg.message}</p>
                      <span
                        className={`mt-1 block text-[10px] ${
                          isMe ? "text-primary-100" : "text-primary-400"
                        }`}
                      >
                        {formatTime(msg.timestamp)}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Chat input */}
          <div className="border-t border-primary-100 bg-primary-50/30 p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex items-center gap-2"
            >
              <Input
                ref={message}
                placeholder="Type a message..."
                className="bg-white border-primary-200 focus-visible:ring-primary-500"
              />
              <Button
                type="submit"
                size="icon"
                className="shrink-0 bg-primary-600 hover:bg-primary-700 text-white rounded-full w-9 h-9"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
