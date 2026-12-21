"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Circle } from "lucide-react";
import { DOMAINS, OBJECTIVES } from "@/data/objectives";
import { LESSONS } from "@/data/lessons";
import { useStudy } from "@/components/study-provider";
import { DomainId } from "@/types/study";

function ObjectiveDiagram({ type }: { type?: string }) {
  if (!type) return null;
  if (type === "controls") {
    return (
      <div className="border-t border-[var(--border-soft)] pt-4 text-xs">
        <div className="font-semibold text-[var(--ink)] mb-2">
          Control Matrix (Category × Function)
        </div>
        <div className="grid sm:grid-cols-3 gap-2">
          <div className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2">
            <span className="font-medium text-[var(--accent)]">Technical:</span> Firewall, SIEM, EDR
          </div>
          <div className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2">
            <span className="font-medium text-[var(--accent)]">Managerial:</span> AUP, Risk Review
          </div>
          <div className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2">
            <span className="font-medium text-[var(--accent)]">Physical:</span> Bollards, Mantrap, CCTV
          </div>
        </div>
      </div>
    );
  }
  if (type === "zerotrust") {
    return (
      <div className="border-t border-[var(--border-soft)] pt-4 text-xs">
        <div className="font-semibold text-[var(--ink)] mb-2">
          Zero Trust Architecture
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-2">
          <div className="flex-1 w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2.5 text-center">
            <span className="font-medium text-[var(--accent)]">Control Plane:</span> Policy Engine + Policy Admin
          </div>
          <span className="text-[var(--ink-soft)] shrink-0">→ enforces via →</span>
          <div className="flex-1 w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2.5 text-center">
            <span className="font-medium text-[var(--accent)]">Data Plane:</span> Policy Enforcement Point (PEP)
          </div>
        </div>
      </div>
    );
  }
  if (type === "ir") {
    return (
      <div className="border-t border-[var(--border-soft)] pt-4 text-xs">
        <div className="font-semibold text-[var(--ink)] mb-2">
          Incident Response Phases
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {["1. Prep", "2. Detect", "3. Analyze", "4. Contain", "5. Eradicate", "6. Recover", "7. Lessons"].map(
            (s) => (
              <span key={s} className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-deep)] px-2.5 py-1">
                {s}
              </span>
            )
          )}
        </div>
      </div>
    );
  }
  if (type === "risk") {
    return (
      <div className="border-t border-[var(--border-soft)] pt-4 text-xs font-mono space-y-1">
        <div className="font-sans font-semibold text-[var(--ink)] mb-1">Quantitative Risk Formulas</div>
        <div className="text-[var(--ink-soft)]">SLE = Asset Value × Exposure Factor (EF)</div>
        <div className="text-[var(--ink-soft)]">ALE = SLE × Annualized Rate of Occurrence (ARO)</div>
      </div>
    );
  }
  if (type === "cloud") {
    return (
      <div className="border-t border-[var(--border-soft)] pt-4 text-xs">
        <div className="font-semibold text-[var(--ink)] mb-2">
          Cloud Shared Responsibility
        </div>
        <div className="grid sm:grid-cols-3 gap-2">
          <div className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2">
            <span className="font-medium text-[var(--accent)]">IaaS:</span> OS + Apps + Data
          </div>
          <div className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2">
            <span className="font-medium text-[var(--accent)]">PaaS:</span> Apps + Data
          </div>
          <div className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2">
            <span className="font-medium text-[var(--accent)]">SaaS:</span> IAM + Config + Data
          </div>
        </div>
      </div>
    );
  }
  return null;
}

function StudyGuideContent() {
  const searchParams = useSearchParams();
  const objParam = searchParams.get("obj");
  const { progress, toggleObjectiveComplete } = useStudy();
  const [selectedDomain, setSelectedDomain] = useState<DomainId | "all">("all");
  const [activeObj, setActiveObj] = useState<string>(objParam ?? "1.1");

  useEffect(() => {
    if (objParam) {
      setActiveObj(objParam);
    }
  }, [objParam]);

  const objectives = OBJECTIVES.filter(
    (o) => selectedDomain === "all" || o.domainId === selectedDomain
  );
  const current = OBJECTIVES.find((o) => o.id === activeObj) ?? objectives[0];
  const lesson = current ? LESSONS[current.id] : undefined;
  const isDone = current ? progress.completedObjectives.includes(current.id) : false;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">SY0-701 Study Guide</h1>
        <p className="text-sm text-[var(--ink-soft)]">
          Concise lessons mapped 1:1 to all {OBJECTIVES.length} official CompTIA SY0-701 objectives.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Objective List */}
        <div className="card-surface rounded-xl p-4 space-y-3 h-fit">
          <select
            value={selectedDomain}
            onChange={(e) => {
              const v = e.target.value;
              setSelectedDomain(v === "all" ? "all" : (Number(v) as DomainId));
            }}
            className="w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2 text-xs"
          >
            <option value="all">All Domains ({OBJECTIVES.length} Objectives)</option>
            {DOMAINS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.code} {d.title}
              </option>
            ))}
          </select>

          <div className="max-h-[60vh] overflow-y-auto space-y-1 pr-1">
            {objectives.map((o) => {
              const done = progress.completedObjectives.includes(o.id);
              const active = current?.id === o.id;
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setActiveObj(o.id)}
                  className={`w-full flex items-start gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                    active
                      ? "bg-[var(--bg-deep)] border border-[var(--border)] text-[var(--ink)]"
                      : "hover:bg-white/5 text-[var(--ink-soft)]"
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--success)]" />
                  ) : (
                    <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-40" />
                  )}
                  <span>
                    <strong className="font-mono text-[var(--accent)]">{o.id}</strong>{" "}
                    {o.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lesson Detail */}
        {current && lesson && (
          <div className="card-surface rounded-xl p-6 space-y-5 h-fit">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h2 className="text-xl font-semibold tracking-tight">
                <span className="font-mono text-base text-[var(--accent)] mr-2">{current.id}</span>
                {current.title}
              </h2>
              <button
                type="button"
                onClick={() => toggleObjectiveComplete(current.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition shrink-0 ${
                  isDone
                    ? "bg-[var(--success)]/15 text-[var(--success)] border border-[var(--success)]/40"
                    : "bg-[var(--accent)] text-[var(--bg-deep)]"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isDone ? "Completed" : "Mark Complete"}
              </button>
            </div>

            <p className="max-w-[68ch] text-sm leading-relaxed text-[var(--ink)]">{lesson.summary}</p>

            <ObjectiveDiagram type={lesson.diagramType} />

            <div className="border-t border-[var(--border-soft)] pt-4 space-y-2">
              <h3 className="text-sm font-semibold text-[var(--ink)]">
                Blueprint topics
              </h3>
              <ul className="max-w-[68ch] list-disc pl-5 space-y-1 text-sm text-[var(--ink-soft)]">
                {current.keyTopics.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--border-soft)] pt-4 space-y-2">
              <h3 className="text-sm font-semibold text-[var(--ink)]">
                Exam takeaways
              </h3>
              <ul className="max-w-[68ch] list-disc pl-5 space-y-1 text-sm text-[var(--ink-soft)]">
                {lesson.examTakeaways.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function StudyGuidePage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm">Loading study guide...</div>}>
      <StudyGuideContent />
    </Suspense>
  );
}
