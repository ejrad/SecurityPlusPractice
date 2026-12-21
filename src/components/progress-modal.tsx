"use client";

import React, { useRef, useState } from "react";
import { Download, Upload, RotateCcw, X, Check } from "lucide-react";
import { useStudy } from "@/components/study-provider";
import { exportProgressJSON } from "@/lib/storage";

interface ProgressModalProps {
  open: boolean;
  onClose: () => void;
}

export function ProgressModal({ open, onClose }: ProgressModalProps) {
  const { progress, importProgress, resetProgress } = useStudy();
  const [status, setStatus] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const handleExport = () => {
    const json = exportProgressJSON(progress);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sy0-701-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus("Progress exported.");
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      importProgress(text);
      setStatus("Progress imported successfully.");
    } catch {
      setStatus("Invalid JSON file. Could not import.");
    }
    e.target.value = "";
  };

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    resetProgress();
    setConfirmReset(false);
    setStatus("All progress has been reset.");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Manage Study Progress"
    >
      <div className="card-surface w-full max-w-md rounded-xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Manage Progress</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 hover:bg-black/15"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mb-5 text-sm text-[var(--ink-soft)]">
          Progress is saved automatically in your browser. Export a backup or
          import it on another device.
        </p>

        <div className="space-y-3">
          <button
            onClick={handleExport}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--bg-deep)] transition hover:bg-[var(--accent-hover)]"
          >
            <Download className="h-4 w-4" />
            Export Progress (.json)
          </button>

          <button
            onClick={() => fileRef.current?.click()}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2.5 text-sm font-medium transition hover:bg-black/15"
          >
            <Upload className="h-4 w-4" />
            Import Progress (.json)
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />

          <button
            onClick={handleReset}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--danger)]/50 px-4 py-2.5 text-sm font-medium text-[var(--danger)] transition hover:bg-[var(--danger)]/10"
          >
            <RotateCcw className="h-4 w-4" />
            {confirmReset ? "Click again to confirm full reset" : "Reset All Progress"}
          </button>
        </div>

        {status && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-black/20 px-3 py-2 text-xs text-[var(--ink)]">
            <Check className="h-4 w-4 text-[var(--success)]" />
            <span>{status}</span>
          </div>
        )}
      </div>
    </div>
  );
}
