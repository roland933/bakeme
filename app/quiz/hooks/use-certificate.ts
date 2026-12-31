
"use client";

import { useState } from "react";
import type { RefObject } from "react";
import { toBlob, toPng } from "html-to-image";
import { useTranslations } from "next-intl";

interface UseCertificateProps {
  certificateRef: RefObject<HTMLDivElement | null>;
  pastry: {
    id: string;
    name: string;
  };
  onClose: () => void;
}

export const useCertificate = ({
  certificateRef,
  pastry,
  onClose,
}: UseCertificateProps) => {
  const t = useTranslations("Quiz");

  const [isDownloading, setIsDownloading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const generateCertificate = async (): Promise<Blob> => {
    if (!certificateRef.current) {
      throw new Error("Certificate element not found.");
    }

    const blob = await toBlob(certificateRef.current, {
      pixelRatio: 2,
      cacheBust: true,
    });

    if (!blob) {
      throw new Error("Could not generate certificate image.");
    }

    return blob;
  };

  const downloadCertificate = async () => {
    if (isDownloading || isSharing || !certificateRef.current) return;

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

  const shareCertificate = async () => {
    if (isSharing || isDownloading || !certificateRef.current) return;

    try {
      setIsSharing(true);
      setIsCopied(false);

      const blob = await generateCertificate();

      const file = new File(
        [blob],
        `bakeme-${pastry.id}-certificate.png`,
        { type: "image/png" },
      );

      // Mobil: natív megosztás
      if (
        navigator.share &&
        navigator.canShare?.({ files: [file] })
      ) {
        await navigator.share({
          files: [file],
          title: t("shareTitle"),
          text: t("shareText", { pastry: pastry.name }),
        });

        return;
      }

      // Desktop: PNG másolása a vágólapra
      if (
        navigator.clipboard?.write &&
        typeof ClipboardItem !== "undefined"
      ) {
        await navigator.clipboard.write([
          new ClipboardItem({
            "image/png": blob,
          }),
        ]);

        setIsCopied(true);

        window.setTimeout(() => {
          setIsCopied(false);
        }, 2500);

        return;
      }

      throw new Error("Image clipboard is not supported.");
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      console.error("Certificate sharing failed:", error);
    } finally {
      setIsSharing(false);
    }
  };

  return {
    isDownloading,
    isSharing,
    isCopied,
    downloadCertificate,
    shareCertificate,
  };
};
