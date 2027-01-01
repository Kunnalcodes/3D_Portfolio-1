import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { demoCertificates } from "../constants";
import { CheckCircle2, XCircle, AlertTriangle, ShieldCheck, RotateCcw } from "lucide-react";

const SAMPLE_IDS = [
  { id: "DEMO-2026-0142", label: "Valid sample" },
  { id: "DEMO-2025-0087", label: "Expired sample" },
  { id: "DEMO-2026-0099", label: "Revoked sample" },
  { id: "BAD-ID-000", label: "Invalid format" },
];

const INITIAL_STEPS = [
  { key: "format", label: "Format check", detail: "Validate ID pattern (DEMO-YYYY-NNNN)" },
  { key: "lookup", label: "Registry lookup", detail: "Search simulated dummy dataset" },
  { key: "validity", label: "Validity window", detail: "Verify issue and expiry dates" },
  { key: "signature", label: "Signature digest", detail: "Compare SHA-256 demo fingerprint" },
];

const CertificateVerifyDemo = () => {
  const prefersReduced = useReducedMotion();
  const [certId, setCertId] = useState("DEMO-2026-0142");
  const [running, setRunning] = useState(false);
  const [steps, setSteps] = useState([]);
  const [result, setResult] = useState(null);

  const runVerification = (inputId) => {
    const id = (inputId ?? certId).trim().toUpperCase();
    setCertId(id);
    setResult(null);
    setSteps([]);

    const formatOk = /^DEMO-\d{4}-\d{4}$/.test(id);
    const record = formatOk ? demoCertificates.find((c) => c.id === id) : null;
    const isExpired = record?.status === "expired";
    const isRevoked = record?.status === "revoked";

    const computedSteps = [
      {
        key: "format",
        label: "Format check",
        status: formatOk ? "pass" : "fail",
        message: formatOk
          ? `Matched expected pattern for ${id}.`
          : "ID does not match DEMO-YYYY-NNNN format.",
      },
      {
        key: "lookup",
        label: "Registry lookup",
        status: !formatOk ? "skip" : record ? "pass" : "fail",
        message: !formatOk
          ? "Skipped because format check failed."
          : record
          ? `Found dummy record for ${record.holder}.`
          : "No matching entry in dummy registry.",
      },
      {
        key: "validity",
        label: "Validity window",
        status: !record ? "skip" : isExpired ? "fail" : isRevoked ? "warn" : "pass",
        message: !record
          ? "Skipped because no record was found."
          : isExpired
          ? `Expired on ${record.expiresAt}.`
          : isRevoked
          ? `Revoked prior to expiry (${record.expiresAt}).`
          : `Valid from ${record.issuedAt} to ${record.expiresAt}.`,
      },
      {
        key: "signature",
        label: "Signature digest",
        status: !record ? "skip" : isRevoked || isExpired ? "warn" : "pass",
        message: !record
          ? "Skipped because no record was found."
          : `Simulated digest: ${record.signaturePrefix}`,
      },
    ];

    const finalResult = !formatOk
      ? { state: "invalid", title: "Invalid Format", summary: "Use a DEMO-YYYY-NNNN identifier." }
      : !record
      ? { state: "not_found", title: "Not Found", summary: "No dummy record matches this ID." }
      : record.status === "valid"
      ? { state: "valid", title: "Verified (Demo)", summary: record.note, record }
      : record.status === "expired"
      ? { state: "expired", title: "Expired (Demo)", summary: record.note, record }
      : { state: "revoked", title: "Revoked (Demo)", summary: record.note, record };

    if (prefersReduced) {
      setSteps(computedSteps);
      setResult(finalResult);
      setRunning(false);
      return;
    }

    setRunning(true);
    computedSteps.forEach((step, idx) => {
      setTimeout(() => {
        setSteps((prev) => [...prev, step]);
        if (idx === computedSteps.length - 1) {
          setResult(finalResult);
          setRunning(false);
        }
      }, (idx + 1) * 260);
    });
  };

  const reset = () => {
    setSteps([]);
    setResult(null);
    setRunning(false);
  };

  const renderStepIcon = (status) => {
    if (status === "pass") return <CheckCircle2 className='w-4 h-4 text-[#10B981] shrink-0' />;
    if (status === "fail") return <XCircle className='w-4 h-4 text-red-400 shrink-0' />;
    if (status === "warn") return <AlertTriangle className='w-4 h-4 text-amber-400 shrink-0' />;
    return <span className='w-4 h-4 rounded-full border border-[#3F3F46] shrink-0' />;
  };

  return (
    <div className='card-surface rounded-2xl p-6 sm:p-8 space-y-6'>
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#27272A]'>
        <div className='flex items-center gap-3'>
          <div className='w-9 h-9 rounded-lg bg-[#10B981]/10 border border-[#10B981]/25 flex items-center justify-center text-[#10B981]'>
            <ShieldCheck className='w-5 h-5' />
          </div>
          <div>
            <h3 className='text-lg font-bold text-[#FAFAFA]'>Verify a Certificate</h3>
            <p className='text-xs font-mono text-[#A1A1AA]'>
              Interactive demo using local dummy data (not a live backend)
            </p>
          </div>
        </div>
        <span className='text-[11px] font-mono uppercase tracking-wider text-[#10B981] border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-1 rounded w-fit'>
          Demo Only
        </span>
      </div>

      {/* Input & Sample Triggers */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runVerification();
        }}
        className='space-y-3'
      >
        <div className='flex flex-col sm:flex-row gap-3'>
          <label htmlFor='cert-demo-input' className='sr-only'>
            Demo Certificate ID
          </label>
          <input
            id='cert-demo-input'
            type='text'
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            placeholder='DEMO-2026-0142'
            className='flex-1 px-4 py-2.5 rounded-lg bg-[#09090B] border border-[#27272A] text-[#FAFAFA] font-mono text-sm placeholder:text-[#52525B] focus:border-[#10B981]'
          />
          <div className='flex gap-2'>
            <button
              type='submit'
              disabled={running}
              className='px-5 py-2.5 rounded-lg bg-[#10B981] hover:bg-[#34D399] text-[#09090B] font-semibold text-sm transition-colors disabled:opacity-60'
            >
              {running ? "Checking..." : "Run Checks"}
            </button>
            {(steps.length > 0 || result) && (
              <button
                type='button'
                onClick={reset}
                aria-label='Reset demo'
                className='px-3 py-2.5 rounded-lg bg-[#18181B] hover:bg-[#27272A] text-[#D4D4D8] border border-[#27272A] transition-colors'
              >
                <RotateCcw className='w-4 h-4' />
              </button>
            )}
          </div>
        </div>

        <div className='flex flex-wrap items-center gap-2'>
          <span className='text-xs font-mono text-[#71717A]'>Try:</span>
          {SAMPLE_IDS.map((sample) => (
            <button
              key={sample.id}
              type='button'
              onClick={() => runVerification(sample.id)}
              className='text-xs font-mono px-2.5 py-1 rounded bg-[#18181B] border border-[#27272A] text-[#D4D4D8] hover:border-[#10B981]/50 hover:text-[#FAFAFA] transition-colors'
            >
              {sample.id} ({sample.label})
            </button>
          ))}
        </div>
      </form>

      {/* Step-by-Step Pipeline */}
      <ol className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3'>
        {INITIAL_STEPS.map((meta, idx) => {
          const live = steps.find((s) => s.key === meta.key);
          return (
            <li
              key={meta.key}
              className={`p-4 rounded-xl border transition-colors ${
                live
                  ? "bg-[#18181B] border-[#3F3F46]"
                  : "bg-[#09090B] border-[#27272A]"
              }`}
            >
              <div className='flex items-center justify-between gap-2 mb-1.5'>
                <span className='text-[11px] font-mono text-[#71717A]'>
                  Step 0{idx + 1}
                </span>
                {live ? renderStepIcon(live.status) : <span className='w-4 h-4' />}
              </div>
              <p className='text-sm font-semibold text-[#FAFAFA]'>{meta.label}</p>
              <p className='text-xs text-[#A1A1AA] mt-1 leading-relaxed'>
                {live ? live.message : meta.detail}
              </p>
            </li>
          );
        })}
      </ol>

      {/* Final Outcome */}
      <AnimatePresence mode='wait'>
        {result && (
          <motion.div
            key={result.state + certId}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={`p-4 rounded-xl border text-sm space-y-1 ${
              result.state === "valid"
                ? "bg-[#10B981]/10 border-[#10B981]/35 text-[#FAFAFA]"
                : result.state === "revoked" || result.state === "expired"
                ? "bg-amber-500/10 border-amber-500/35 text-[#FAFAFA]"
                : "bg-red-500/10 border-red-500/35 text-[#FAFAFA]"
            }`}
          >
            <p className='font-semibold'>{result.title}</p>
            <p className='text-xs text-[#D4D4D8]'>{result.summary}</p>
            {result.record && (
              <p className='text-xs font-mono text-[#A1A1AA] pt-1'>
                Program: {result.record.program} · Holder: {result.record.holder}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CertificateVerifyDemo;
