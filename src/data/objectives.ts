import { DomainInfo, Objective } from "@/types/study";

export const DOMAINS: DomainInfo[] = [
  {
    id: 1,
    code: "1.0",
    title: "General Security Concepts",
    weight: 12,
    description:
      "Security controls, CIA triad, AAA, Zero Trust, physical security, deception, change management, and cryptography/PKI.",
  },
  {
    id: 2,
    code: "2.0",
    title: "Threats, Vulnerabilities, and Mitigations",
    weight: 22,
    description:
      "Threat actors and motivations, attack vectors, social engineering, vulnerability types, malicious activity indicators, and mitigation techniques.",
  },
  {
    id: 3,
    code: "3.0",
    title: "Security Architecture",
    weight: 18,
    description:
      "Cloud/hybrid/IaC/serverless models, enterprise infrastructure placement, secure communications, data protection, and resilience/recovery.",
  },
  {
    id: 4,
    code: "4.0",
    title: "Security Operations",
    weight: 28,
    description:
      "Hardening, asset management, vulnerability management, alerting/SIEM, firewalls/IDS/email/IAM controls, automation, incident response, and logs.",
  },
  {
    id: 5,
    code: "5.0",
    title: "Security Program Management and Oversight",
    weight: 20,
    description:
      "Security governance, risk management, third-party vendor risk, compliance/privacy, audits/penetration testing, and security awareness.",
  },
];

export const OBJECTIVES: Objective[] = [
  {
    id: "1.1",
    domainId: 1,
    title: "Compare and contrast various types of security controls.",
    keyTopics: [
      "Categories: Technical, Managerial, Operational, Physical",
      "Control types: Preventive, Deterrent, Detective, Corrective, Compensating, Directive",
    ],
  },
  {
    id: "1.2",
    domainId: 1,
    title: "Summarize fundamental security concepts.",
    keyTopics: [
      "CIA Triad & Non-repudiation",
      "AAA (Authentication, Authorization, Accounting)",
      "Gap analysis",
      "Zero Trust (Control Plane & Data Plane)",
      "Physical security & Deception technology (Honeypot, Honeynet, Honeyfile, Honeytoken)",
    ],
  },
  {
    id: "1.3",
    domainId: 1,
    title: "Explain the importance of change management processes and the impact to security.",
    keyTopics: [
      "Business processes: approval, ownership, stakeholders, impact analysis, backout plan, SOP",
      "Technical implications: allow/deny lists, downtime, service restarts, legacy apps, dependencies",
      "Documentation & Version control",
    ],
  },
  {
    id: "1.4",
    domainId: 1,
    title: "Explain the importance of using appropriate cryptographic solutions.",
    keyTopics: [
      "PKI: public/private keys, key escrow",
      "Encryption levels, symmetric vs. asymmetric, key exchange",
      "Tools: TPM, HSM, KMS, secure enclave",
      "Obfuscation: steganography, tokenization, data masking",
      "Hashing, salting, digital signatures, key stretching, blockchain",
      "Certificates: CA, CRL, OCSP, self-signed, root of trust, CSR, wildcard",
    ],
  },
  {
    id: "2.1",
    domainId: 2,
    title: "Compare and contrast common threat actors and motivations.",
    keyTopics: [
      "Actors: Nation-state, Unskilled attacker, Hacktivist, Insider threat, Organized crime, Shadow IT",
      "Attributes: internal/external, resources/funding, sophistication",
      "Motivations: data exfiltration, espionage, disruption, financial gain, revenge, war",
    ],
  },
  {
    id: "2.2",
    domainId: 2,
    title: "Explain common threat vectors and attack surfaces.",
    keyTopics: [
      "Message-based, image-based, file-based, voice call, removable device",
      "Vulnerable software, unsupported systems, unsecure networks, open ports, default credentials",
      "Supply chain (MSPs, vendors, suppliers)",
      "Social engineering: phishing, vishing, smishing, BEC, pretexting, watering hole, typosquatting",
    ],
  },
  {
    id: "2.3",
    domainId: 2,
    title: "Explain various types of vulnerabilities.",
    keyTopics: [
      "Application: memory injection, buffer overflow, race conditions (TOC/TOU), malicious update",
      "OS-based & Web-based (SQLi, XSS)",
      "Hardware (firmware, EOL, legacy) & Virtualization (VM escape, resource reuse)",
      "Cloud-specific, Supply chain, Cryptographic, Misconfiguration, Mobile (sideloading, jailbreaking), Zero-day",
    ],
  },
  {
    id: "2.4",
    domainId: 2,
    title: "Given a scenario, analyze indicators of malicious activity.",
    keyTopics: [
      "Malware: ransomware, trojan, worm, spyware, bloatware, virus, keylogger, logic bomb, rootkit",
      "Physical, Network (DDoS, DNS, wireless, on-path, replay), Application (injection, XSS, CSRF, directory traversal)",
      "Cryptographic (downgrade, collision, birthday) & Password attacks (spraying, brute force)",
      "Indicators: account lockout, concurrent sessions, impossible travel, resource consumption, missing logs",
    ],
  },
  {
    id: "2.5",
    domainId: 2,
    title: "Explain the purpose of mitigation techniques used to secure the enterprise.",
    keyTopics: [
      "Segmentation, ACLs, application allow list, isolation, patching, encryption, monitoring, least privilege",
      "Configuration enforcement, decommissioning",
      "Hardening: endpoint protection, host-based firewall, HIPS, disabling ports/protocols, default password changes",
    ],
  },
  {
    id: "3.1",
    domainId: 3,
    title: "Compare and contrast security implications of different architecture models.",
    keyTopics: [
      "Cloud (responsibility matrix, hybrid, third-party), IaC, Serverless, Microservices",
      "Network: air-gapped, logical segmentation, SDN, on-premises, centralized vs. decentralized",
      "Containerization, Virtualization, IoT, ICS/SCADA, RTOS, Embedded systems, High availability",
      "Considerations: resilience, cost, scalability, patchability, power, compute",
    ],
  },
  {
    id: "3.2",
    domainId: 3,
    title: "Given a scenario, apply security principles to secure enterprise infrastructure.",
    keyTopics: [
      "Device placement, security zones, attack surface, fail-open vs. fail-closed, inline vs. tap/monitor",
      "Appliances: jump server, proxy, IPS/IDS, load balancer, sensors",
      "Port security (802.1X, EAP) & Firewalls (WAF, UTM, NGFW, Layer 4/7)",
      "Secure communication: VPN, TLS, IPSec, SD-WAN, SASE",
    ],
  },
  {
    id: "3.3",
    domainId: 3,
    title: "Compare and contrast concepts and strategies to protect data.",
    keyTopics: [
      "Data types & classifications (Sensitive, Confidential, Public, Restricted, Private, Critical)",
      "Data states (at rest, in transit, in use), data sovereignty, geolocation",
      "Protection methods: encryption, hashing, masking, tokenization, obfuscation, segmentation, permissions",
    ],
  },
  {
    id: "3.4",
    domainId: 3,
    title: "Explain the importance of resilience and recovery in security architecture.",
    keyTopics: [
      "High availability: load balancing vs. clustering",
      "Site considerations: Hot, Warm, Cold, geographic dispersion, multi-cloud",
      "Testing: tabletop, failover, simulation, parallel processing",
      "Backups (onsite/offsite, snapshots, replication, journaling) & Power (generators, UPS)",
    ],
  },
  {
    id: "4.1",
    domainId: 4,
    title: "Given a scenario, apply common security techniques to computing resources.",
    keyTopics: [
      "Secure baselines & hardening targets (mobile, workstations, servers, switches, routers, cloud, ICS/IoT)",
      "Wireless: site surveys, heat maps, WPA3, RADIUS",
      "Mobile: MDM, BYOD, COPE, CYOD",
      "Application security: input validation, secure cookies, static analysis, code signing, sandboxing",
    ],
  },
  {
    id: "4.2",
    domainId: 4,
    title: "Explain the security implications of proper hardware, software, and data asset management.",
    keyTopics: [
      "Acquisition/procurement, assignment/ownership, classification",
      "Monitoring/asset tracking (inventory, enumeration)",
      "Disposal/decommissioning (sanitization, destruction, certification, data retention)",
    ],
  },
  {
    id: "4.3",
    domainId: 4,
    title: "Explain various activities associated with vulnerability management.",
    keyTopics: [
      "Identification: vulnerability scans, SAST/DAST, threat feeds (OSINT, dark web), pen testing, bug bounty",
      "Analysis: false positives/negatives, CVSS, CVE, exposure factor, risk tolerance",
      "Remediation: patching, segmentation, compensating controls, exceptions",
      "Validation (rescanning, audit) & Reporting",
    ],
  },
  {
    id: "4.4",
    domainId: 4,
    title: "Explain security alerting and monitoring concepts and tools.",
    keyTopics: [
      "Activities: log aggregation, alerting, scanning, archiving, quarantine, alert tuning",
      "Tools: SCAP, benchmarks, SIEM, AV, DLP, SNMP traps, NetFlow, vulnerability scanners",
    ],
  },
  {
    id: "4.5",
    domainId: 4,
    title: "Given a scenario, modify enterprise capabilities to enhance security.",
    keyTopics: [
      "Firewall rules/ACLs, screened subnets, IDS/IPS signatures",
      "Web filtering, OS security (GPO, SELinux), secure protocols/ports, DNS filtering",
      "Email security (DMARC, DKIM, SPF), FIM, DLP, NAC, EDR/XDR, UBA",
    ],
  },
  {
    id: "4.6",
    domainId: 4,
    title: "Given a scenario, implement and maintain identity and access management.",
    keyTopics: [
      "Provisioning/de-provisioning, identity proofing, federation, SSO (LDAP, OAuth, SAML)",
      "Access controls: MAC, DAC, RBAC, Rule-based, ABAC, time-of-day, least privilege",
      "MFA factors & implementations, password best practices, passwordless",
      "PAM: just-in-time permissions, password vaulting, ephemeral credentials",
    ],
  },
  {
    id: "4.7",
    domainId: 4,
    title: "Explain the importance of automation and orchestration related to secure operations.",
    keyTopics: [
      "Use cases: user/resource provisioning, guard rails, ticket creation, escalation, CI/CD, APIs",
      "Benefits: efficiency, enforcing baselines, reaction time, workforce multiplier",
      "Considerations: complexity, cost, single point of failure, technical debt",
    ],
  },
  {
    id: "4.8",
    domainId: 4,
    title: "Explain appropriate incident response activities.",
    keyTopics: [
      "Process: Preparation, Detection, Analysis, Containment, Eradication, Recovery, Lessons learned",
      "Training, tabletop exercises, simulations, root cause analysis, threat hunting",
      "Digital forensics: legal hold, chain of custody, acquisition, preservation, e-discovery",
    ],
  },
  {
    id: "4.9",
    domainId: 4,
    title: "Given a scenario, use data sources to support an investigation.",
    keyTopics: [
      "Log data: firewall, application, endpoint, OS security, IPS/IDS, network, metadata",
      "Data sources: vulnerability scans, automated reports, dashboards, packet captures (PCAP)",
    ],
  },
  {
    id: "5.1",
    domainId: 5,
    title: "Summarize elements of effective security governance.",
    keyTopics: [
      "Guidelines, Policies (AUP, BCP, DRP, IR, SDLC, Change Management), Standards, Procedures/Playbooks",
      "External considerations (regulatory, legal, industry) & Governance structures (boards, committees)",
      "Roles & responsibilities: Owners, Controllers, Processors, Custodians/stewards",
    ],
  },
  {
    id: "5.2",
    domainId: 5,
    title: "Explain elements of the risk management process.",
    keyTopics: [
      "Risk identification, assessment, qualitative vs. quantitative (SLE, ARO, ALE)",
      "Risk register (KRI, risk owners, threshold), risk tolerance & appetite",
      "Strategies: Transfer, Accept, Avoid, Mitigate",
      "Business Impact Analysis: RTO, RPO, MTTR, MTBF",
    ],
  },
  {
    id: "5.3",
    domainId: 5,
    title: "Explain the processes associated with third-party risk assessment and management.",
    keyTopics: [
      "Vendor assessment: pen testing, right-to-audit, independent assessments, supply chain analysis",
      "Vendor selection: due diligence, conflict of interest",
      "Agreements: SLA, MOA, MOU, MSA, WO/SOW, NDA, BPA",
      "Vendor monitoring, questionnaires, rules of engagement",
    ],
  },
  {
    id: "5.4",
    domainId: 5,
    title: "Summarize elements of effective security compliance.",
    keyTopics: [
      "Compliance reporting & consequences (fines, sanctions, reputational damage, loss of license)",
      "Due diligence/due care, attestation, automation",
      "Privacy: GDPR, data subject, controller vs. processor, right to be forgotten, data retention",
    ],
  },
  {
    id: "5.5",
    domainId: 5,
    title: "Explain types and purposes of audits and assessments.",
    keyTopics: [
      "Attestation, Internal (compliance, audit committee, self-assessment), External (regulatory, third-party)",
      "Penetration testing: physical, offensive, defensive, integrated, known/partially known/unknown environment, passive/active recon",
    ],
  },
  {
    id: "5.6",
    domainId: 5,
    title: "Given a scenario, implement security awareness practices.",
    keyTopics: [
      "Phishing campaigns, recognizing & reporting suspicious messages",
      "Anomalous behavior recognition & User guidance (insider threat, passwords, removable media, remote work)",
      "Reporting, monitoring, development, execution",
    ],
  },
];

export function getDomainById(id: number): DomainInfo | undefined {
  return DOMAINS.find((d) => d.id === id);
}

export function getObjectiveById(id: string): Objective | undefined {
  return OBJECTIVES.find((o) => o.id === id);
}
