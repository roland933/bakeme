
"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

import type { Pastry } from "../types/pastry";
import PastryCertificate from "./pastry-certificate";
import QuizButton from "@/components/shared/quiz-button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCertificate } from "../hooks/use-certificate";

interface CertificateDialogProps {
  pastry: Pastry;
  open: boolean;
  onClose: () => void;
}

const CertificateDialog = ({
  pastry,
  open,
  onClose,
}: CertificateDialogProps) => {
  const t = useTranslations("Certificate");

  const [displayName, setDisplayName] = useState("");

  const certificateRef = useRef<HTMLDivElement>(null);

  const isNativeShareSupported =
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function";

  const {
    isDownloading,
    isSharing,
    isCopied,
    downloadCertificate,
    shareCertificate,
  } = useCertificate({
    certificateRef,
    pastry,
    onClose,
  });

  const shareLabel = isSharing
    ? t("sharing")
    : isCopied
      ? t("copied")
      : isNativeShareSupported
        ? t("share")
        : t("copyImage");

  useEffect(() => {
    if (open) {
      setDisplayName("")
    }
  }, [open])

  return (
    <>
      <Dialog
        open={open}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) onClose();
        }}
      >
        <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-3xl border border-[#E8C9A8] bg-[#FFFCF6] p-6 shadow-xl">
          <DialogHeader className="text-center">
            <DialogTitle className="font-display text-2xl font-bold text-[#573B2C]">
              {t("title")}
            </DialogTitle>

            <DialogDescription className="mt-2 text-sm text-[#795B46]">
              {t("description")}
            </DialogDescription>
          </DialogHeader>

          <div>
            <label
              htmlFor="certificate-name"
              className="mb-2 block text-sm font-semibold text-[#573B2C]"
            >
              {t("nameLabel")}
            </label>

            <input
              id="certificate-name"
              type="text"
              maxLength={40}
              value={displayName}
              onChange={(event) => setDisplayName(event.target.value)}
              placeholder={t("namePlaceholder")}
              className="w-full rounded-xl border border-[#E8C9A8] bg-white px-4 py-3 text-[#573B2C] outline-none transition focus:border-[#D78E55] focus:ring-2 focus:ring-[#D78E55]/20"
            />

            <p className="mt-2 text-xs text-[#92745F]">
              {t("optional")}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <QuizButton
              type="Button"
              label={
                isDownloading ? t("downloading") : t("download")
              }
              onClick={downloadCertificate}
              disabled={isDownloading || isSharing}
              className="mt-2 w-full"
            />

            <QuizButton
              type="Button"
              label={shareLabel}
              onClick={shareCertificate}
              disabled={isDownloading || isSharing}
              variant="caramel"
              className="w-full"
            />
          </div>
        </DialogContent>
      </Dialog>


      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-[-10000px] top-0"
      >
        <div ref={certificateRef}>
          <PastryCertificate
            pastry={pastry}
            displayName={displayName.trim()}
            translations={{
              title: t("certificateTitle"),
              subtitle: t("subtitle"),
              footer: t("footer"),
            }}
          />
        </div>
      </div>
    </>
  );
};

export default CertificateDialog;
