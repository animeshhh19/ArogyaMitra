"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Download } from "lucide-react";
import PrescriptionModal from "@/components/PrescriptionModal";

const CompleteDialog = ({ onClose, isOpen, consultationData }) => {
  const [isOpenPrescription, setIsOpenPrescription] = useState(false);

  return (
    <>
      <AlertDialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
        <AlertDialogContent className="max-w-md p-6 bg-white rounded-2xl shadow-2xl">
          <AlertDialogHeader className="text-center sm:text-left">
            <div className="flex items-center gap-2 text-emerald-600 mb-1">
              <CheckCircle2 className="h-6 w-6" />
              <AlertDialogTitle className="text-xl font-bold text-gray-900">
                Consultation Finished
              </AlertDialogTitle>
            </div>
            <AlertDialogDescription className="text-sm text-gray-600 pt-1">
              Your consultation has concluded successfully. You can now download your digital prescription or return to the dashboard.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="py-3 flex flex-col gap-2.5">
            <Button
              type="button"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center justify-center gap-2 py-2.5 shadow-sm"
              onClick={() => setIsOpenPrescription(true)}
            >
              <Download className="h-4 w-4" />
              Download / Print Prescription (PDF)
            </Button>
          </div>

          <AlertDialogFooter className="flex justify-end pt-2 border-t">
            <Button
              variant="outline"
              size="sm"
              className="text-xs text-gray-600"
              onClick={onClose}
            >
              Return to Home
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {isOpenPrescription && (
        <PrescriptionModal
          isOpen={isOpenPrescription}
          onClose={() => setIsOpenPrescription(false)}
          consultation={consultationData}
        />
      )}
    </>
  );
};

export default CompleteDialog;
