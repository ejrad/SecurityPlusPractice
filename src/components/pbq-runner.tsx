"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { ArrowUp, ArrowDown, Bookmark, CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { PBQTask, FirewallRule } from "@/types/study";

interface PBQRunnerProps {
  task: PBQTask;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onComplete: (passed: boolean) => void;
  examMode?: boolean;
}

export function PBQRunner({
  task,
  isBookmarked,
  onToggleBookmark,
  onComplete,
  examMode = false,
}: PBQRunnerProps) {
  const [checked, setChecked] = useState(false);
  const [passed, setPassed] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Matching state
  const [matchAnswers, setMatchAnswers] = useState<Record<string, string>>({});

  // Ordering state
  const [orderIds, setOrderIds] = useState<string[]>(() =>
    task.type === "ordering" ? [...task.items].reverse().map((i) => i.id) : []
  );

  // Firewall state
  const [rules, setRules] = useState<FirewallRule[]>(() =>
    task.type === "firewall" ? task.initialRules.map((r) => ({ ...r })) : []
  );

  // Log analysis state
  const [logAnswers, setLogAnswers] = useState<Record<string, number>>({});

  // Network diagram state
  const [zoneAnswers, setZoneAnswers] = useState<Record<string, string>>({});

  const reset = () => {
    setChecked(false);
    setPassed(false);
    setInteracted(false);
    setMatchAnswers({});
    if (task.type === "ordering") {
      setOrderIds([...task.items].reverse().map((i) => i.id));
    }
    if (task.type === "firewall") {
      setRules(task.initialRules.map((r) => ({ ...r })));
    }
    setLogAnswers({});
    setZoneAnswers({});
  };

  const evaluate = useCallback((): boolean => {
    if (task.type === "matching") {
      return task.pairs.every((p) => matchAnswers[p.id] === p.answer);
    }
    if (task.type === "ordering") {
      return task.correctOrder.every((id, i) => orderIds[i] === id);
    }
    if (task.type === "firewall") {
      return task.expectedRules.every((exp, i) => {
        const cur = rules[i];
        return (
          cur &&
          cur.action === exp.action &&
          cur.protocol === exp.protocol &&
          cur.port === exp.port &&
          cur.source === exp.source &&
          cur.destination === exp.destination
        );
      });
    }
    if (task.type === "log-analysis") {
      return task.prompts.every((p) => logAnswers[p.id] === p.correctIndex);
    }
    if (task.type === "network-diagram") {
      return task.devices.every((d) => zoneAnswers[d.id] === d.correctZoneId);
    }
    return false;
  }, [task, matchAnswers, orderIds, rules, logAnswers, zoneAnswers]);

  // In examMode, silently report current correctness only after user interaction
  useEffect(() => {
    if (!examMode || !interacted) return;
    onCompleteRef.current(evaluate());
  }, [examMode, interacted, evaluate]);

  const validate = () => {
    const ok = evaluate();
    setChecked(true);
    setPassed(ok);
    onComplete(ok);
  };

  const moveOrder = (idx: number, dir: -1 | 1) => {
    const next = [...orderIds];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setOrderIds(next);
    setInteracted(true);
  };

  const moveRule = (idx: number, dir: -1 | 1) => {
    const next = [...rules];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setRules(next);
    setInteracted(true);
  };

  return (
    <div className="card-surface rounded-xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded bg-[var(--bg-deep)] px-2 py-0.5 font-mono text-[var(--accent)]">
            Domain {task.domainId}.0 · Obj {task.objectiveId}
          </span>
          <span className="rounded bg-[var(--bg-deep)] px-2 py-0.5 uppercase text-[var(--ink-soft)]">
            {task.type.replace("-", " ")}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleBookmark}
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
            isBookmarked
              ? "bg-[var(--accent)] text-[var(--bg-deep)]"
              : "border border-[var(--border-soft)] text-[var(--ink-soft)]"
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" />
          <span>{isBookmarked ? "Bookmarked" : "Bookmark"}</span>
        </button>
      </div>

      <div>
        <h2 className="text-lg font-semibold">{task.title}</h2>
        <p className="mt-1 text-sm text-[var(--ink-soft)]">{task.scenario}</p>
      </div>

      {/* MATCHING */}
      {task.type === "matching" && (
        <div className="space-y-3">
          {task.pairs.map((pair) => (
            <div
              key={pair.id}
              className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)]/60 p-3"
            >
              <span className="text-sm font-medium">{pair.prompt}</span>
              <select
                value={matchAnswers[pair.id] ?? ""}
                onChange={(e) => {
                  setMatchAnswers((prev) => ({ ...prev, [pair.id]: e.target.value }));
                  setInteracted(true);
                }}
                className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-1.5 text-sm sm:w-64"
              >
                <option value="">Select match...</option>
                {task.pairs.map((opt) => (
                  <option key={opt.id} value={opt.answer}>
                    {opt.answer}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}

      {/* ORDERING */}
      {task.type === "ordering" && (
        <div className="space-y-2">
          {orderIds.map((id, idx) => {
            const item = task.items.find((i) => i.id === id);
            return (
              <div
                key={id}
                className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)]/60 p-3"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[var(--accent)]">
                    #{idx + 1}
                  </span>
                  <span className="text-sm font-medium">{item?.label}</span>
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => moveOrder(idx, -1)}
                    disabled={idx === 0}
                    className="rounded p-1.5 hover:bg-white/10 disabled:opacity-30"
                    aria-label="Move up"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveOrder(idx, 1)}
                    disabled={idx === orderIds.length - 1}
                    className="rounded p-1.5 hover:bg-white/10 disabled:opacity-30"
                    aria-label="Move down"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* FIREWALL */}
      {task.type === "firewall" && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[var(--bg-deep)] text-[var(--ink-soft)]">
              <tr>
                <th className="p-2">Order</th>
                <th className="p-2">Action</th>
                <th className="p-2">Proto</th>
                <th className="p-2">Port</th>
                <th className="p-2">Source</th>
                <th className="p-2">Destination</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-soft)]">
              {rules.map((rule, idx) => (
                <tr key={rule.id}>
                  <td className="p-2 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveRule(idx, -1)}
                        disabled={idx === 0}
                        className="rounded p-1 hover:bg-white/10 disabled:opacity-30"
                        aria-label="Move rule up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveRule(idx, 1)}
                        disabled={idx === rules.length - 1}
                        className="rounded p-1 hover:bg-white/10 disabled:opacity-30"
                        aria-label="Move rule down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                  <td className="p-2">
                    <select
                      value={rule.action}
                      onChange={(e) => {
                        const next = [...rules];
                        next[idx] = { ...rule, action: e.target.value as FirewallRule["action"] };
                        setRules(next);
                        setInteracted(true);
                      }}
                      className="rounded border border-[var(--border-soft)] bg-[var(--bg-deep)] px-2 py-1"
                    >
                      <option value="ALLOW">ALLOW</option>
                      <option value="DENY">DENY</option>
                    </select>
                  </td>
                  <td className="p-2">
                    <select
                      value={rule.protocol}
                      onChange={(e) => {
                        const next = [...rules];
                        next[idx] = { ...rule, protocol: e.target.value as FirewallRule["protocol"] };
                        setRules(next);
                        setInteracted(true);
                      }}
                      className="rounded border border-[var(--border-soft)] bg-[var(--bg-deep)] px-2 py-1"
                    >
                      {task.options.protocols.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-2">
                    <select
                      value={rule.port}
                      onChange={(e) => {
                        const next = [...rules];
                        next[idx] = { ...rule, port: e.target.value };
                        setRules(next);
                        setInteracted(true);
                      }}
                      className="rounded border border-[var(--border-soft)] bg-[var(--bg-deep)] px-2 py-1"
                    >
                      {task.options.ports.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-2">
                    <select
                      value={rule.source}
                      onChange={(e) => {
                        const next = [...rules];
                        next[idx] = { ...rule, source: e.target.value };
                        setRules(next);
                        setInteracted(true);
                      }}
                      className="rounded border border-[var(--border-soft)] bg-[var(--bg-deep)] px-2 py-1"
                    >
                      {task.options.sources.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-2">
                    <select
                      value={rule.destination}
                      onChange={(e) => {
                        const next = [...rules];
                        next[idx] = { ...rule, destination: e.target.value };
                        setRules(next);
                        setInteracted(true);
                      }}
                      className="rounded border border-[var(--border-soft)] bg-[var(--bg-deep)] px-2 py-1"
                    >
                      {task.options.destinations.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* LOG ANALYSIS */}
      {task.type === "log-analysis" && (
        <div className="space-y-4">
          <pre className="overflow-x-auto rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] p-4 font-mono text-xs leading-relaxed text-[var(--ink)]">
            {task.logs.join("\n")}
          </pre>
          <div className="space-y-3">
            {task.prompts.map((p) => (
              <div key={p.id} className="space-y-1.5">
                <div className="text-sm font-medium">{p.question}</div>
                <div className="grid gap-2 sm:grid-cols-3">
                  {p.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setLogAnswers((prev) => ({ ...prev, [p.id]: idx }));
                        setInteracted(true);
                      }}
                      className={`rounded-lg border px-3 py-2 text-left text-xs sm:text-sm transition ${
                        logAnswers[p.id] === idx
                          ? "border-[var(--accent)] bg-[var(--accent)]/15 font-medium"
                          : "border-[var(--border-soft)] bg-[var(--bg-deep)]/60"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NETWORK DIAGRAM / ZONES */}
      {task.type === "network-diagram" && (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {task.zones.map((z) => (
              <div key={z.id} className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)]/50 p-3">
                <div className="text-xs font-semibold text-[var(--accent)]">{z.label}</div>
                <div className="text-xs text-[var(--ink-soft)]">{z.description}</div>
              </div>
            ))}
          </div>
          <div className="space-y-2.5">
            {task.devices.map((dev) => (
              <div
                key={dev.id}
                className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)]/60 p-3"
              >
                <span className="text-sm font-medium">{dev.label}</span>
                <select
                  value={zoneAnswers[dev.id] ?? ""}
                  onChange={(e) => {
                    setZoneAnswers((prev) => ({ ...prev, [dev.id]: e.target.value }));
                    setInteracted(true);
                  }}
                  className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-1.5 text-sm sm:w-64"
                >
                  <option value="">Assign zone...</option>
                  {task.zones.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        {!examMode && (
          <button
            type="button"
            onClick={validate}
            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--bg-deep)] hover:bg-[var(--accent-hover)]"
          >
            Validate Solution
          </button>
        )}
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-soft)] px-3.5 py-2 text-sm hover:bg-white/5"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {!examMode && checked && (
        <div
          className={`rounded-lg border p-4 text-sm ${
            passed
              ? "border-[var(--success)] bg-[var(--success)]/10"
              : "border-[var(--danger)] bg-[var(--danger)]/10"
          }`}
        >
          <div className="flex items-center gap-2 font-semibold mb-1">
            {passed ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-[var(--success)]" />
                <span>Correct Solution</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-[var(--danger)]" />
                <span>Not quite — review and adjust</span>
              </>
            )}
          </div>
          <p className="text-xs text-[var(--ink-soft)]">{task.explanation}</p>
        </div>
      )}
    </div>
  );
}
