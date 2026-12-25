
"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Download, X } from "lucide-react";
import { useTranslations } from "next-intl";

import type { Pastry } from "../types/pastry";
import PastryCertificate from "./pastry-certificate";
import QuizButton from "@/components/shared/quiz-button";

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
  const [isDownloading, setIsDownloading] = useState(false);

  const certificateRef = useRef<HTMLDivElement>(null);

  if (!open) return null;

  const downloadCertificate = async () => {
    if (!certificateRef.current || isDownloading) return;

    try {
      setIsDownloading(true);

      const dataUrl = await toPng(certificateRef.current, {
        pixelRatio: 2,
        cacheBust: true,
      });

      const link = document.createElement("a");
      link.download = `bakeme-${pastry.id}-certificate.png`;
      link.href = dataUrl;
      link.click();

      onClose();
    } catch (error) {
      console.error("Certificate download failed:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        onClick={onClose}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-title"
          className="relative w-full max-w-md rounded-3xl bg-[#FFFCF6] p-6 shadow-xl"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={t("close")}
            className="absolute right-5 top-5 rounded-full p-2 text-[#92745F] hover:bg-[#F5EBDD]"
          >
            <X size={20} />
          </button>

          <div className="mb-6 text-center">
            <h2
              id="certificate-title"
              className="font-display text-2xl font-bold text-[#573B2C]"
            >
              {t("title")}
            </h2>

            <p className="mt-2 text-sm text-[#795B46]">
              {t("description")}
            </p>
          </div>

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

          <QuizButton
            type="Button"
            label={isDownloading ? t("downloading") : t("download")}
            icon={Download}
            onClick={downloadCertificate}
            disabled={isDownloading}
            className="mt-6 w-full bg-[#D78E55] text-white hover:bg-[#C77B43]"
          />
        </div>
      </div>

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
