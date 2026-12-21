"use client";

import React from "react";
import { Printer } from "lucide-react";

export default function CheatSheetsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Printable Cheat Sheets</h1>
          <p className="text-sm text-[var(--ink-soft)]">
            High-yield SY0-701 summaries formatted for clean printing or PDF export.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--bg-deep)] hover:bg-[var(--accent-hover)]"
        >
          <Printer className="h-4 w-4" />
          Print / Save PDF
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="card-surface rounded-xl p-5 print-break-inside-avoid">
          <h2 className="text-base font-bold text-[var(--accent)] mb-2">
            Common Ports & Secure Alternatives
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-xs">
            <div>22: SSH / SFTP / SCP</div>
            <div>23: Telnet (Insecure)</div>
            <div>25: SMTP</div>
            <div>49: TACACS+ (TCP)</div>
            <div>53: DNS (TCP/UDP)</div>
            <div>67/68: DHCP (UDP)</div>
            <div>80: HTTP</div>
            <div>88: Kerberos</div>
            <div>110: POP3 / 995 POP3S</div>
            <div>123: NTP (UDP)</div>
            <div>143: IMAP / 993 IMAPS</div>
            <div>161/162: SNMP (UDP)</div>
            <div>389: LDAP / 636 LDAPS</div>
            <div>443: HTTPS (TLS)</div>
            <div>445: SMB</div>
            <div>465/587: SMTPS</div>
            <div>514: Syslog (UDP)</div>
            <div>1812/1813: RADIUS (UDP)</div>
            <div>3389: RDP</div>
            <div>500/4500: IKE / IPsec</div>
          </div>
        </section>

        <section className="card-surface rounded-xl p-5 print-break-inside-avoid">
          <h2 className="text-base font-bold text-[var(--accent)] mb-2">
            Risk & BIA Formulas
          </h2>
          <ul className="space-y-1.5 text-xs">
            <li><strong>SLE</strong> = Asset Value × Exposure Factor (EF)</li>
            <li><strong>ALE</strong> = SLE × Annualized Rate of Occurrence (ARO)</li>
            <li><strong>RPO</strong> = Max acceptable data loss (time)</li>
            <li><strong>RTO</strong> = Max acceptable downtime</li>
            <li><strong>MTBF</strong> = Avg time between failures</li>
            <li><strong>MTTR</strong> = Avg time to repair</li>
            <li><strong>Strategies:</strong> Mitigate, Transfer, Avoid, Accept</li>
          </ul>
        </section>

        <section className="card-surface rounded-xl p-5 print-break-inside-avoid">
          <h2 className="text-base font-bold text-[var(--accent)] mb-2">
            Incident Response & Forensics
          </h2>
          <ol className="list-decimal pl-4 space-y-1 text-xs">
            <li>Preparation</li>
            <li>Detection</li>
            <li>Analysis</li>
            <li>Containment (isolate first—preserve RAM!)</li>
            <li>Eradication</li>
            <li>Recovery</li>
            <li>Lessons Learned</li>
          </ol>
          <p className="mt-2 text-xs text-[var(--ink-soft)]">
            <strong>Order of Volatility:</strong> CPU/Cache → RAM → Network State → Disk → Archival Backups.
          </p>
        </section>

        <section className="card-surface rounded-xl p-5 print-break-inside-avoid">
          <h2 className="text-base font-bold text-[var(--accent)] mb-2">
            Email Authentication & IAM
          </h2>
          <ul className="space-y-1.5 text-xs">
            <li><strong>SPF:</strong> DNS TXT listing authorized sending mail IPs.</li>
            <li><strong>DKIM:</strong> Cryptographic signature verifying sender domain & integrity.</li>
            <li><strong>DMARC:</strong> Policy (none/quarantine/reject) + reporting for SPF/DKIM failures.</li>
            <li><strong>SAML 2.0:</strong> XML-based enterprise web SSO.</li>
            <li><strong>OAuth 2.0:</strong> Token-based delegated authorization.</li>
            <li><strong>RADIUS vs TACACS+:</strong> RADIUS (UDP, encrypts password); TACACS+ (TCP, encrypts full packet).</li>
          </ul>
        </section>

        <section className="card-surface rounded-xl p-5 print-break-inside-avoid">
          <h2 className="text-base font-bold text-[var(--accent)] mb-2">
            Cryptography & PKI Quick Ref
          </h2>
          <ul className="space-y-1.5 text-xs">
            <li><strong>TPM:</strong> Motherboard chip for endpoint keys / BitLocker.</li>
            <li><strong>HSM:</strong> Dedicated tamper-resistant enterprise key appliance.</li>
            <li><strong>CRL vs OCSP:</strong> Downloadable revocation list vs real-time status check.</li>
            <li><strong>Salting + Key Stretching:</strong> Defeats rainbow tables & slows brute force.</li>
            <li><strong>Tokenization vs Masking:</strong> Vault reference token vs obscured display characters.</li>
          </ul>
        </section>

        <section className="card-surface rounded-xl p-5 print-break-inside-avoid">
          <h2 className="text-base font-bold text-[var(--accent)] mb-2">
            SY0-701 Exam Weights
          </h2>
          <ul className="space-y-1 text-xs">
            <li>1.0 General Security Concepts — <strong>12%</strong></li>
            <li>2.0 Threats, Vulnerabilities & Mitigations — <strong>22%</strong></li>
            <li>3.0 Security Architecture — <strong>18%</strong></li>
            <li>4.0 Security Operations — <strong>28%</strong></li>
            <li>5.0 Security Program Mgmt & Oversight — <strong>20%</strong></li>
            <li className="pt-1 text-[var(--ink-soft)]">Max 90 Qs · 90 Mins · Target: 750/900</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
