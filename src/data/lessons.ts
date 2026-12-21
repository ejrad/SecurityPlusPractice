export interface LessonContent {
  objectiveId: string;
  summary: string;
  examTakeaways: string[];
  diagramType?: "controls" | "zerotrust" | "cloud" | "ir" | "risk";
}

export const LESSONS: Record<string, LessonContent> = {
  "1.1": {
    objectiveId: "1.1",
    summary:
      "Security controls are classified by Category (Technical, Managerial, Operational, Physical) and Function (Preventive, Deterrent, Detective, Corrective, Compensating, Directive). Exam scenarios often combine both.",
    examTakeaways: [
      "Preventive stops an incident before it happens (firewall, bollard, MFA).",
      "Detective identifies and logs activity (SIEM, IDS, CCTV, motion sensor).",
      "Compensating substitutes when the primary control isn't feasible (isolating an unpatchable legacy host).",
      "Directive instructs behavior (AUP, warning signs).",
    ],
    diagramType: "controls",
  },
  "1.2": {
    objectiveId: "1.2",
    summary:
      "Core security principles include the CIA Triad, Non-repudiation, AAA, Gap Analysis, Zero Trust (Control Plane vs. Data Plane), Physical Security, and Deception Technologies.",
    examTakeaways: [
      "Zero Trust Control Plane (Policy Engine + Policy Administrator) evaluates context; Data Plane (Policy Enforcement Point) enforces access.",
      "Honeypot = single decoy system; Honeynet = decoy network; Honeyfile = decoy file; Honeytoken = decoy credential/API key.",
      "Non-repudiation is achieved with asymmetric digital signatures.",
    ],
    diagramType: "zerotrust",
  },
  "1.3": {
    objectiveId: "1.3",
    summary:
      "Structured change management prevents outages and security regressions through approval workflows, impact analysis, backout plans, maintenance windows, and post-change documentation.",
    examTakeaways: [
      "Always prepare a tested backout (rollback) plan before CAB approval.",
      "Impact analysis uncovers downstream dependencies and legacy app constraints.",
      "Update network diagrams, SOPs, and version control immediately after changes.",
    ],
  },
  "1.4": {
    objectiveId: "1.4",
    summary:
      "Cryptography and PKI protect confidentiality, integrity, and authenticity across data states using symmetric/asymmetric ciphers, hashing, key stretching, hardware roots of trust, and certificates.",
    examTakeaways: [
      "TPM = motherboard chip for device keys; HSM = dedicated tamper-resistant enterprise key appliance.",
      "Salting defeats rainbow tables; key stretching (PBKDF2/Argon2) slows brute force.",
      "OCSP checks single certificate revocation in real time; CRLs are downloadable revocation lists.",
      "Tokenization swaps sensitive data for vault references; Steganography hides data inside carrier files.",
    ],
  },
  "2.1": {
    objectiveId: "2.1",
    summary:
      "Threat actors differ by internal/external origin, funding, sophistication, and motivation—ranging from nation-states and organized crime to hacktivists, insiders, and Shadow IT.",
    examTakeaways: [
      "Nation-state = high funding, espionage/disruption, zero-day implants.",
      "Shadow IT = internal staff using unapproved SaaS/tools without IT oversight.",
      "Organized crime = financially motivated (ransomware, BEC).",
    ],
  },
  "2.2": {
    objectiveId: "2.2",
    summary:
      "Threat vectors are the paths attackers use to deliver payloads or gain access: messaging, voice/SMS, removable media, open ports, default credentials, supply chains, and social engineering.",
    examTakeaways: [
      "Phishing (email), Vishing (voice), Smishing (SMS), BEC (executive/finance impersonation).",
      "Watering hole compromises a site frequented by targets; typosquatting registers lookalike domains.",
      "Supply chain attacks target trusted MSPs, vendors, or software dependencies.",
    ],
  },
  "2.3": {
    objectiveId: "2.3",
    summary:
      "Vulnerabilities span applications (buffer overflow, race conditions), web apps (SQLi, XSS), hardware/firmware (EOL, legacy), virtualization (VM escape), cloud, mobile (sideloading, jailbreaking), and zero-days.",
    examTakeaways: [
      "TOC/TOU race conditions exploit changes between security validation and resource use.",
      "Sideloading installs unvetted mobile packages outside official stores.",
      "Zero-day = newly disclosed flaw with no vendor patch yet available.",
    ],
  },
  "2.4": {
    objectiveId: "2.4",
    summary:
      "Recognizing indicators of malicious activity across malware, network attacks, application attacks, cryptographic attacks, and password attacks is heavily tested in scenarios and log PBQs.",
    examTakeaways: [
      "Password spraying tests one common password across many accounts to avoid lockouts.",
      "Impossible travel = logins from distant locations within an impossible timeframe.",
      "Rootkits hide processes/files via kernel hooks; logic bombs trigger on conditions.",
      "DNS amplification uses spoofed source IPs (reflection) + larger responses.",
    ],
  },
  "2.5": {
    objectiveId: "2.5",
    summary:
      "Enterprise mitigation techniques reduce attack surfaces and contain exposure through segmentation, ACLs, application allow-listing, patching, least privilege, and host hardening.",
    examTakeaways: [
      "Application allow-listing blocks unknown executables (stronger than signature deny lists).",
      "Segment and isolate EOL/unpatchable systems behind strict ACLs.",
      "Hardening baselines disable unnecessary ports/protocols and change default passwords.",
    ],
  },
  "3.1": {
    objectiveId: "3.1",
    summary:
      "Architecture models—Cloud (IaaS/PaaS/SaaS), IaC, Serverless, Containers, Air-gapped, SDN, and ICS/SCADA/RTOS—carry distinct security and availability trade-offs.",
    examTakeaways: [
      "In SaaS, the customer still owns user identities, access controls, and data classification.",
      "IaC enables repeatable, version-controlled infrastructure and drift detection.",
      "ICS/SCADA/RTOS prioritize deterministic availability; avoid unscheduled automated reboots.",
    ],
    diagramType: "cloud",
  },
  "3.2": {
    objectiveId: "3.2",
    summary:
      "Securing enterprise infrastructure requires proper device placement (DMZ, inline IPS vs. passive IDS tap, jump servers, WAFs), failure modes, 802.1X, and encrypted tunnels (IPsec, TLS, SASE).",
    examTakeaways: [
      "Fail-open prioritizes availability; fail-closed prioritizes confidentiality/integrity.",
      "IPS sits inline to block; NIDS uses a passive tap/SPAN port to alert without adding latency.",
      "SASE converges SD-WAN with cloud-delivered security (SWG, CASB, ZTNA).",
    ],
  },
  "3.3": {
    objectiveId: "3.3",
    summary:
      "Data protection depends on classification, data states (at rest, in transit, in use), legal data sovereignty/geolocation, and technical controls like encryption, masking, and tokenization.",
    examTakeaways: [
      "Data in use resides in CPU/RAM during active processing.",
      "Data sovereignty binds data to the laws of the country where it is stored/processed.",
      "Masking/obfuscation protects sensitive fields in QA/non-production environments.",
    ],
  },
  "3.4": {
    objectiveId: "3.4",
    summary:
      "Resilience and recovery combine high availability (load balancing, clustering), recovery sites (Hot, Warm, Cold), testing (tabletop, failover), immutable offsite backups, and UPS/generator power.",
    examTakeaways: [
      "Hot site = live sync, fastest RTO; Cold site = empty facility, slowest RTO, lowest cost.",
      "UPS bridges short outages immediately until generators spin up.",
      "Immutable/offsite backups protect recovery from domain-admin ransomware.",
    ],
  },
  "4.1": {
    objectiveId: "4.1",
    summary:
      "Securing computing resources involves maintaining baselines, hardening endpoints/network gear, wireless security (site surveys, WPA3-SAE, RADIUS), MDM models (BYOD, COPE, CYOD), and app security.",
    examTakeaways: [
      "WPA3 uses SAE to prevent offline dictionary attacks on the handshake.",
      "COPE = corporate-owned, personally enabled (full MDM control + limited personal use).",
      "Input validation, secure cookies, SAST, and code signing harden applications.",
    ],
  },
  "4.2": {
    objectiveId: "4.2",
    summary:
      "Asset management spans procurement, ownership assignment, inventory/enumeration, and secure disposal (sanitization for reuse vs. destruction).",
    examTakeaways: [
      "Cryptographic erase / sanitization lets SSDs be reused safely; degaussing only works on magnetic HDDs/tapes.",
      "Maintain certificates of sanitization or destruction for audit compliance.",
    ],
  },
  "4.3": {
    objectiveId: "4.3",
    summary:
      "Vulnerability management identifies weaknesses (scans, SAST/DAST, OSINT/threat feeds, pen tests, bug bounties), analyzes/prioritizes them (CVSS, false positives), remediates, and rescans to validate.",
    examTakeaways: [
      "False positive = flagged weakness that doesn't exist (e.g., backported Linux fix); False negative = missed real flaw.",
      "SAST inspects source code at rest; DAST tests running applications.",
      "Always rescan after patching to validate remediation.",
    ],
  },
  "4.4": {
    objectiveId: "4.4",
    summary:
      "Security monitoring aggregates logs and telemetry via SIEM, SCAP benchmarks, DLP, SNMP traps, and NetFlow, followed by alert tuning and quarantine.",
    examTakeaways: [
      "Alert tuning reduces false positives and analyst alert fatigue.",
      "NetFlow records traffic metadata (IPs, ports, bytes) without full packet payloads.",
      "SCAP standardizes automated vulnerability and configuration compliance checks.",
    ],
  },
  "4.5": {
    objectiveId: "4.5",
    summary:
      "Modifying enterprise capabilities includes configuring top-down firewall ACLs, IDS/IPS, email authentication (SPF, DKIM, DMARC), OS hardening (GPO, SELinux), NAC, and EDR/XDR.",
    examTakeaways: [
      "Stateless ACLs evaluate top-down; place specific ALLOW rules above explicit DENY ALL.",
      "DMARC (`p=reject`) enforces policy when SPF and DKIM fail.",
      "NAC checks endpoint health posture before granting LAN access.",
    ],
  },
  "4.6": {
    objectiveId: "4.6",
    summary:
      "IAM encompasses provisioning/de-provisioning, SSO/federation (SAML, OAuth, LDAP), access control models (MAC, DAC, RBAC, ABAC), MFA factors, and PAM (JIT, ephemeral credentials).",
    examTakeaways: [
      "SAML uses XML assertions for enterprise SSO; OAuth 2.0 handles delegated authorization.",
      "ABAC evaluates user, device, and environment attributes dynamically.",
      "JIT permissions + ephemeral credentials grant temporary elevated access that auto-expires.",
    ],
  },
  "4.7": {
    objectiveId: "4.7",
    summary:
      "Automation and orchestration (SOAR, APIs, IaC) enforce baselines, speed up incident reaction time, and act as a workforce multiplier—while introducing complexity and single-point-of-failure risks.",
    examTakeaways: [
      "SOAR automates repetitive triage (ticket creation, enrichment, containment).",
      "Considerations include technical debt, cost, and ongoing supportability.",
    ],
  },
  "4.8": {
    objectiveId: "4.8",
    summary:
      "Incident response follows 7 phases: Preparation, Detection, Analysis, Containment, Eradication, Recovery, and Lessons Learned, supported by digital forensics (chain of custody, legal hold, order of volatility).",
    examTakeaways: [
      "Contain first (e.g., EDR isolate) before eradicating or reimaging so forensic evidence is preserved.",
      "Collect most volatile evidence first (RAM -> network state -> disk -> backups).",
      "Chain of custody documents every handler and hash from acquisition onward.",
    ],
    diagramType: "ir",
  },
  "4.9": {
    objectiveId: "4.9",
    summary:
      "Investigations rely on correlating firewall, application, endpoint, OS, IPS/IDS, and network logs alongside vulnerability scans, dashboards, and packet captures (PCAP).",
    examTakeaways: [
      "Standardize NTP across all hosts so log timestamps align during correlation.",
      "PCAPs capture full packet payloads; NetFlow captures flow metadata.",
    ],
  },
  "5.1": {
    objectiveId: "5.1",
    summary:
      "Security governance establishes Policies, Standards (mandatory), Procedures (step-by-step), and Guidelines (recommended), plus governance boards and data roles (Owner, Controller, Processor, Custodian).",
    examTakeaways: [
      "Data Controller determines why/how personal data is processed; Data Processor processes it on the controller's behalf.",
      "Standards are mandatory technical requirements; Guidelines are advisory.",
    ],
  },
  "5.2": {
    objectiveId: "5.2",
    summary:
      "Risk management covers identification, qualitative/quantitative analysis (SLE, ARO, ALE), risk registers (KRIs), risk appetite/tolerance, 4 strategies (Transfer, Accept, Avoid, Mitigate), and BIA metrics (RTO, RPO, MTTR, MTBF).",
    examTakeaways: [
      "SLE = Asset Value × Exposure Factor; ALE = SLE × ARO.",
      "RPO = max acceptable data loss (time); RTO = max acceptable downtime.",
      "KRI = early-warning metric in the risk register.",
    ],
    diagramType: "risk",
  },
  "5.3": {
    objectiveId: "5.3",
    summary:
      "Third-party risk management evaluates vendors (pen tests, right-to-audit, supply chain), checks conflicts of interest, and formalizes expectations via SLA, MOU, MOA, MSA, SOW/RoE, NDA, and BPA.",
    examTakeaways: [
      "Right-to-audit clauses allow customers to inspect vendor controls.",
      "MOU = non-binding intent; SLA = uptime/response metrics; SOW/RoE = assessment scope and boundaries.",
    ],
  },
  "5.4": {
    objectiveId: "5.4",
    summary:
      "Compliance and privacy require internal/external reporting, due diligence/due care, attestation, and adherence to regulations like GDPR (right to be forgotten) and PCI DSS.",
    examTakeaways: [
      "Non-compliance consequences include fines, sanctions, reputational damage, and loss of license.",
      "GDPR right to be forgotten allows data subjects to request erasure when lawful retention ends.",
    ],
  },
  "5.5": {
    objectiveId: "5.5",
    summary:
      "Audits and assessments include internal self-assessments, external independent third-party audits, and penetration testing (known/partially known/unknown environments; passive vs. active recon).",
    examTakeaways: [
      "Passive recon gathers OSINT without touching target systems; active recon directly scans/probes.",
      "Unknown-environment tests provide zero prior architecture/credential details.",
    ],
  },
  "5.6": {
    objectiveId: "5.6",
    summary:
      "Security awareness programs reduce human risk through simulated phishing campaigns, reporting workflows, anomalous behavior recognition, and targeted guidance on remote work, passwords, and removable media.",
    examTakeaways: [
      "Track both phishing click rates and reporting rates.",
      "Instruct users to turn in unknown USB drives to Security/IT without plugging them in.",
    ],
  },
};
