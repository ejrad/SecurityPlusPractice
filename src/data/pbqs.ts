import { PBQTask } from "@/types/study";

export const PBQ_TASKS: PBQTask[] = [
  // ── 5 MATCHING TASKS ──────────────────────────────────────────────────────
  {
    id: "pbq-01",
    type: "matching",
    domainId: 1,
    objectiveId: "1.1",
    title: "Security Control Classification",
    scenario: "Match each implemented safeguard to its primary control category and function.",
    explanation:
      "Bollards physically prevent vehicle entry; SIEM detects technical events; an AUP directs personnel behavior; warning banners deter unauthorized access.",
    pairs: [
      { id: "m1", prompt: "Concrete bollards at lobby entrance", answer: "Physical / Preventive" },
      { id: "m2", prompt: "SIEM alert on failed root logins", answer: "Technical / Detective" },
      { id: "m3", prompt: "Acceptable Use Policy (AUP)", answer: "Managerial / Directive" },
      { id: "m4", prompt: "Login warning banner", answer: "Technical / Deterrent" },
    ],
  },
  {
    id: "pbq-02",
    type: "matching",
    domainId: 2,
    objectiveId: "2.4",
    title: "Malware Behavior Identification",
    scenario: "Match each observed symptom to the most likely malware type.",
    explanation:
      "Worms self-propagate over networks; logic bombs trigger on conditions; rootkits hide processes in the kernel; ransomware encrypts files for extortion.",
    pairs: [
      { id: "m1", prompt: "Self-propagates across SMB without user clicks", answer: "Worm" },
      { id: "m2", prompt: "Triggers 30 days after an employee's account is disabled", answer: "Logic bomb" },
      { id: "m3", prompt: "Hooks kernel APIs to hide files from Task Manager", answer: "Rootkit" },
      { id: "m4", prompt: "Encrypts shared drives and drops a payment demand", answer: "Ransomware" },
    ],
  },
  {
    id: "pbq-03",
    type: "matching",
    domainId: 1,
    objectiveId: "1.4",
    title: "Cryptographic & Obfuscation Solutions",
    scenario: "Match each security requirement to the appropriate cryptographic or obfuscation mechanism.",
    explanation:
      "Salted key stretching protects stored passwords; tokenization swaps sensitive fields for vault tokens; HSMs protect enterprise CA keys; OCSP checks live certificate status.",
    pairs: [
      { id: "m1", prompt: "Protect stored user passwords against rainbow tables", answer: "Salting + Argon2/PBKDF2" },
      { id: "m2", prompt: "Replace PANs with format-preserving vault references", answer: "Tokenization" },
      { id: "m3", prompt: "Tamper-resistant appliance for enterprise Root CA keys", answer: "HSM" },
      { id: "m4", prompt: "Real-time certificate revocation lookup", answer: "OCSP" },
    ],
  },
  {
    id: "pbq-04",
    type: "matching",
    domainId: 5,
    objectiveId: "5.2",
    title: "Risk Management Strategies",
    scenario: "Match each leadership decision to the corresponding risk management strategy.",
    explanation:
      "Insurance transfers financial risk; stopping a risky service avoids it; patching/ACLs mitigate it; formal sign-off accepts it.",
    pairs: [
      { id: "m1", prompt: "Purchase a $5M cyber liability policy", answer: "Transfer" },
      { id: "m2", prompt: "Decommission an unpatchable legacy portal", answer: "Avoid" },
      { id: "m3", prompt: "Deploy MFA and network segmentation", answer: "Mitigate" },
      { id: "m4", prompt: "Sign an exception for low-impact risk", answer: "Accept" },
    ],
  },
  {
    id: "pbq-05",
    type: "matching",
    domainId: 5,
    objectiveId: "5.3",
    title: "Third-Party Agreement Types",
    scenario: "Match each vendor governance need to the correct agreement document.",
    explanation:
      "SLAs set uptime targets; NDAs protect confidential disclosures; MOUs express non-binding intent; SOWs define specific project deliverables.",
    pairs: [
      { id: "m1", prompt: "Guarantee 99.95% cloud uptime and 15-min response", answer: "SLA" },
      { id: "m2", prompt: "Protect proprietary source code shared during evaluation", answer: "NDA" },
      { id: "m3", prompt: "Non-binding statement of shared cooperation goals", answer: "MOU" },
      { id: "m4", prompt: "Define penetration test scope, hours, and deliverables", answer: "SOW / RoE" },
    ],
  },

  // ── 5 ORDERING TASKS ──────────────────────────────────────────────────────
  {
    id: "pbq-06",
    type: "ordering",
    domainId: 4,
    objectiveId: "4.8",
    title: "Incident Response Lifecycle Order",
    scenario: "Arrange the official SY0-701 Incident Response phases in their proper sequence from start to finish.",
    explanation:
      "Preparation precedes Detection and Analysis, followed by Containment, Eradication, Recovery, and Lessons Learned.",
    items: [
      { id: "prep", label: "Preparation" },
      { id: "det", label: "Detection & Analysis" },
      { id: "cont", label: "Containment" },
      { id: "erad", label: "Eradication" },
      { id: "rec", label: "Recovery" },
      { id: "ll", label: "Lessons Learned" },
    ],
    correctOrder: ["prep", "det", "cont", "erad", "rec", "ll"],
  },
  {
    id: "pbq-07",
    type: "ordering",
    domainId: 4,
    objectiveId: "4.8",
    title: "Digital Forensics Order of Volatility",
    scenario: "Order these evidence sources from MOST volatile (collect first) to LEAST volatile (collect last).",
    explanation:
      "CPU registers/cache and RAM vanish on power loss; network state changes rapidly; local disk persists longer; offline archival backups are least volatile.",
    items: [
      { id: "ram", label: "System Memory (RAM) & running processes" },
      { id: "net", label: "Active network connections & routing tables" },
      { id: "disk", label: "Local SSD / HDD filesystem" },
      { id: "arch", label: "Offline archival tape / cold backup" },
    ],
    correctOrder: ["ram", "net", "disk", "arch"],
  },
  {
    id: "pbq-08",
    type: "ordering",
    domainId: 1,
    objectiveId: "1.3",
    title: "Change Management Workflow",
    scenario: "Arrange these change management steps in the proper order for a production firewall upgrade.",
    explanation:
      "Analyze impact and prepare a backout plan before CAB approval, execute during the maintenance window, then update documentation.",
    items: [
      { id: "imp", label: "Perform impact analysis & write backout plan" },
      { id: "cab", label: "Obtain Change Advisory Board (CAB) approval" },
      { id: "exec", label: "Execute change during maintenance window" },
      { id: "doc", label: "Verify service health & update network diagrams/SOPs" },
    ],
    correctOrder: ["imp", "cab", "exec", "doc"],
  },
  {
    id: "pbq-09",
    type: "ordering",
    domainId: 4,
    objectiveId: "4.3",
    title: "Vulnerability Management Lifecycle",
    scenario: "Order the vulnerability management activities from initial discovery through closure.",
    explanation:
      "Identify vulnerabilities, confirm/prioritize (CVSS/false-positive check), remediate (patch/mitigate), then rescan to validate and report.",
    items: [
      { id: "id", label: "Run authenticated vulnerability scan" },
      { id: "ana", label: "Filter false positives & prioritize by CVSS/exposure" },
      { id: "rem", label: "Apply patches or compensating controls" },
      { id: "val", label: "Rescan to validate remediation & report" },
    ],
    correctOrder: ["id", "ana", "rem", "val"],
  },
  {
    id: "pbq-10",
    type: "ordering",
    domainId: 1,
    objectiveId: "1.4",
    title: "TLS Certificate Issuance Flow",
    scenario: "Order the steps to obtain and deploy a third-party TLS certificate for a web server.",
    explanation:
      "Generate a key pair and CSR on the server, submit to the CA for validation, receive the signed certificate, and install it on the web server.",
    items: [
      { id: "csr", label: "Generate private key and CSR on web server" },
      { id: "sub", label: "Submit CSR to Certificate Authority (CA)" },
      { id: "sign", label: "CA validates domain ownership and signs certificate" },
      { id: "inst", label: "Install signed certificate and intermediate chain" },
    ],
    correctOrder: ["csr", "sub", "sign", "inst"],
  },

  // ── 5 FIREWALL RULE TASKS ─────────────────────────────────────────────────
  {
    id: "pbq-11",
    type: "firewall",
    domainId: 4,
    objectiveId: "4.5",
    title: "DMZ Web Server & Jump Box ACL",
    scenario:
      "Configure a top-down stateless ACL: (1) Allow HTTPS from Any to Web Server 10.0.1.10, (2) Allow SSH only from Admin Jump Box 10.0.2.5 to 10.0.1.10, (3) Deny all other traffic.",
    explanation:
      "Specific allow rules must appear above the explicit deny-all rule at the bottom.",
    initialRules: [
      { id: "r1", action: "ALLOW", protocol: "TCP", port: "443", source: "Any", destination: "10.0.1.10" },
      { id: "r2", action: "DENY", protocol: "ANY", port: "Any", source: "Any", destination: "Any" },
      { id: "r3", action: "ALLOW", protocol: "TCP", port: "22", source: "10.0.2.5", destination: "10.0.1.10" },
    ],
    expectedRules: [
      { action: "ALLOW", protocol: "TCP", port: "443", source: "Any", destination: "10.0.1.10" },
      { action: "ALLOW", protocol: "TCP", port: "22", source: "10.0.2.5", destination: "10.0.1.10" },
      { action: "DENY", protocol: "ANY", port: "Any", source: "Any", destination: "Any" },
    ],
    options: {
      protocols: ["TCP", "UDP", "ICMP", "ANY"],
      ports: ["22", "80", "443", "3389", "Any"],
      sources: ["Any", "10.0.2.5", "10.0.1.10"],
      destinations: ["10.0.1.10", "10.0.2.5", "Any"],
    },
  },
  {
    id: "pbq-12",
    type: "firewall",
    domainId: 4,
    objectiveId: "4.5",
    title: "Database Tier Isolation",
    scenario:
      "Configure rules for the Database Subnet (10.0.3.20): (1) Allow PostgreSQL (5432/TCP) only from App Server 10.0.2.15, (2) Deny RDP (3389/TCP) from Any to 10.0.3.20, (3) Deny all other inbound traffic.",
    explanation:
      "Only the application tier should reach port 5432; administrative RDP and all other traffic are blocked.",
    initialRules: [
      { id: "r1", action: "ALLOW", protocol: "TCP", port: "5432", source: "Any", destination: "10.0.3.20" },
      { id: "r2", action: "DENY", protocol: "TCP", port: "3389", source: "Any", destination: "10.0.3.20" },
      { id: "r3", action: "DENY", protocol: "ANY", port: "Any", source: "Any", destination: "Any" },
    ],
    expectedRules: [
      { action: "ALLOW", protocol: "TCP", port: "5432", source: "10.0.2.15", destination: "10.0.3.20" },
      { action: "DENY", protocol: "TCP", port: "3389", source: "Any", destination: "10.0.3.20" },
      { action: "DENY", protocol: "ANY", port: "Any", source: "Any", destination: "Any" },
    ],
    options: {
      protocols: ["TCP", "UDP", "ANY"],
      ports: ["5432", "3389", "443", "Any"],
      sources: ["Any", "10.0.2.15", "10.0.3.20"],
      destinations: ["10.0.3.20", "10.0.2.15", "Any"],
    },
  },
  {
    id: "pbq-13",
    type: "firewall",
    domainId: 4,
    objectiveId: "4.5",
    title: "Secure Directory & Time Sync Egress",
    scenario:
      "Configure outbound rules for Internal Servers (10.0.4.0/24): (1) Allow LDAPS (636/TCP) to IdP 10.0.5.10, (2) Allow NTP (123/UDP) to NTP Server 10.0.5.20, (3) Deny unencrypted LDAP (389/TCP) to Any.",
    explanation:
      "Enforce encrypted LDAPS (636/TCP) and NTP (123/UDP) while blocking cleartext LDAP (389/TCP).",
    initialRules: [
      { id: "r1", action: "ALLOW", protocol: "TCP", port: "389", source: "10.0.4.0/24", destination: "10.0.5.10" },
      { id: "r2", action: "ALLOW", protocol: "UDP", port: "123", source: "10.0.4.0/24", destination: "10.0.5.20" },
      { id: "r3", action: "DENY", protocol: "TCP", port: "389", source: "10.0.4.0/24", destination: "Any" },
    ],
    expectedRules: [
      { action: "ALLOW", protocol: "TCP", port: "636", source: "10.0.4.0/24", destination: "10.0.5.10" },
      { action: "ALLOW", protocol: "UDP", port: "123", source: "10.0.4.0/24", destination: "10.0.5.20" },
      { action: "DENY", protocol: "TCP", port: "389", source: "10.0.4.0/24", destination: "Any" },
    ],
    options: {
      protocols: ["TCP", "UDP", "ANY"],
      ports: ["389", "636", "123", "Any"],
      sources: ["10.0.4.0/24", "Any"],
      destinations: ["10.0.5.10", "10.0.5.20", "Any"],
    },
  },
  {
    id: "pbq-14",
    type: "firewall",
    domainId: 4,
    objectiveId: "4.5",
    title: "Block Lateral SMB & Telnet",
    scenario:
      "Harden the Workstation VLAN (10.0.10.0/24): (1) Allow HTTPS (443/TCP) to Proxy 10.0.1.50, (2) Deny SMB (445/TCP) to Any, (3) Deny Telnet (23/TCP) to Any.",
    explanation:
      "Blocking lateral SMB (445) and insecure Telnet (23) reduces ransomware propagation and credential sniffing.",
    initialRules: [
      { id: "r1", action: "ALLOW", protocol: "TCP", port: "443", source: "10.0.10.0/24", destination: "10.0.1.50" },
      { id: "r2", action: "ALLOW", protocol: "TCP", port: "445", source: "10.0.10.0/24", destination: "Any" },
      { id: "r3", action: "DENY", protocol: "TCP", port: "23", source: "10.0.10.0/24", destination: "Any" },
    ],
    expectedRules: [
      { action: "ALLOW", protocol: "TCP", port: "443", source: "10.0.10.0/24", destination: "10.0.1.50" },
      { action: "DENY", protocol: "TCP", port: "445", source: "10.0.10.0/24", destination: "Any" },
      { action: "DENY", protocol: "TCP", port: "23", source: "10.0.10.0/24", destination: "Any" },
    ],
    options: {
      protocols: ["TCP", "UDP", "ANY"],
      ports: ["23", "443", "445", "Any"],
      sources: ["10.0.10.0/24", "Any"],
      destinations: ["10.0.1.50", "Any"],
    },
  },
  {
    id: "pbq-15",
    type: "firewall",
    domainId: 4,
    objectiveId: "4.5",
    title: "SIEM Log Forwarding & DNS",
    scenario:
      "Configure rules for DMZ Hosts (172.16.1.0/24): (1) Allow Syslog-TLS (6514/TCP) to SIEM 10.0.8.10, (2) Allow DNS (53/UDP) to Internal DNS 10.0.8.5, (3) Deny all other traffic.",
    explanation:
      "DMZ hosts send encrypted logs to the SIEM and resolve names via internal DNS; everything else is denied.",
    initialRules: [
      { id: "r1", action: "ALLOW", protocol: "TCP", port: "6514", source: "172.16.1.0/24", destination: "10.0.8.10" },
      { id: "r2", action: "DENY", protocol: "ANY", port: "Any", source: "Any", destination: "Any" },
      { id: "r3", action: "ALLOW", protocol: "UDP", port: "53", source: "172.16.1.0/24", destination: "10.0.8.5" },
    ],
    expectedRules: [
      { action: "ALLOW", protocol: "TCP", port: "6514", source: "172.16.1.0/24", destination: "10.0.8.10" },
      { action: "ALLOW", protocol: "UDP", port: "53", source: "172.16.1.0/24", destination: "10.0.8.5" },
      { action: "DENY", protocol: "ANY", port: "Any", source: "Any", destination: "Any" },
    ],
    options: {
      protocols: ["TCP", "UDP", "ANY"],
      ports: ["53", "514", "6514", "Any"],
      sources: ["172.16.1.0/24", "Any"],
      destinations: ["10.0.8.10", "10.0.8.5", "Any"],
    },
  },

  // ── 5 LOG ANALYSIS TASKS ──────────────────────────────────────────────────
  {
    id: "pbq-16",
    type: "log-analysis",
    domainId: 4,
    objectiveId: "4.9",
    title: "SSH Brute Force & Compromise",
    scenario: "Review the Linux `/var/log/auth.log` excerpt and answer the investigation questions.",
    explanation:
      "Multiple failed root password attempts from 203.0.113.45 culminated in an accepted publickey login for `svc_deploy`.",
    logs: [
      "Dec 20 02:14:01 web01 sshd[4120]: Failed password for root from 203.0.113.45 port 51922 ssh2",
      "Dec 20 02:14:03 web01 sshd[4120]: Failed password for root from 203.0.113.45 port 51922 ssh2",
      "Dec 20 02:14:09 web01 sshd[4133]: Failed password for invalid user admin from 203.0.113.45 port 51980 ssh2",
      "Dec 20 02:14:15 web01 sshd[4141]: Accepted publickey for svc_deploy from 203.0.113.45 port 52001 ssh2",
    ],
    prompts: [
      {
        id: "p1",
        question: "Which source IP should be blocked at the perimeter firewall?",
        options: ["203.0.113.45", "10.0.1.10", "127.0.0.1"],
        correctIndex: 0,
      },
      {
        id: "p2",
        question: "Which account was successfully accessed by that IP?",
        options: ["root", "admin", "svc_deploy"],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "pbq-17",
    type: "log-analysis",
    domainId: 4,
    objectiveId: "4.9",
    title: "Web Server SQL Injection Attempt",
    scenario: "Analyze the Apache access log entries to identify the attack vector and target endpoint.",
    explanation:
      "The `UNION SELECT` payload against `/api/users` returned HTTP 200 with a large response (48210 bytes), indicating successful SQL injection.",
    logs: [
      '198.51.100.77 - - [20/Dec/2026:10:01:12 +0000] "GET /index.html HTTP/1.1" 200 4120',
      '198.51.100.77 - - [20/Dec/2026:10:01:44 +0000] "GET /api/users?id=1%20UNION%20SELECT%20username,password%20FROM%20accounts-- HTTP/1.1" 200 48210',
      '198.51.100.77 - - [20/Dec/2026:10:01:55 +0000] "GET /robots.txt HTTP/1.1" 404 196',
    ],
    prompts: [
      {
        id: "p1",
        question: "What type of attack succeeded on `/api/users`?",
        options: ["SQL injection", "Directory traversal", "DDoS amplification"],
        correctIndex: 0,
      },
      {
        id: "p2",
        question: "Which mitigation BEST prevents this flaw in application code?",
        options: [
          "Parameterized queries (prepared statements)",
          "Disabling robots.txt",
          "Increasing HTTP timeout",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "pbq-18",
    type: "log-analysis",
    domainId: 2,
    objectiveId: "2.4",
    title: "DNS Tunneling / C2 Beaconing",
    scenario: "Inspect the internal DNS resolver query log for signs of command-and-control activity.",
    explanation:
      "Workstation 10.0.10.42 is sending high-entropy hex-encoded subdomains to `c2-sync.badsite.example` at exact 60-second intervals.",
    logs: [
      "10:00:00 client 10.0.10.18 query: mail.company.com A",
      "10:00:05 client 10.0.10.42 query: 7f9a2b88c1e0.c2-sync.badsite.example TXT",
      "10:01:05 client 10.0.10.42 query: 3a11d904fe21.c2-sync.badsite.example TXT",
      "10:02:05 client 10.0.10.42 query: 9c44b210aa77.c2-sync.badsite.example TXT",
    ],
    prompts: [
      {
        id: "p1",
        question: "Which internal host is exhibiting C2 beaconing?",
        options: ["10.0.10.18", "10.0.10.42", "10.0.1.1"],
        correctIndex: 1,
      },
      {
        id: "p2",
        question: "Which action should the analyst take FIRST?",
        options: [
          "Isolate 10.0.10.42 via EDR and sinkhole/block the domain",
          "Decommission the internal DNS server",
          "Reformat all switches",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "pbq-19",
    type: "log-analysis",
    domainId: 2,
    objectiveId: "2.4",
    title: "Password Spraying vs. Impossible Travel",
    scenario: "Analyze the Identity Provider (IdP) authentication log.",
    explanation:
      "User `j.miller` authenticated from New York and London within 14 minutes (impossible travel) and then registered a new MFA device.",
    logs: [
      "14:02:11 UTC | user=j.miller | src=74.125.19.10 (New York, US) | result=SUCCESS | mfa=FIDO2",
      "14:16:04 UTC | user=j.miller | src=185.12.44.91 (London, UK) | result=SUCCESS | mfa=SMS",
      "14:17:20 UTC | user=j.miller | action=MFA_DEVICE_ADDED | device=AuthenticatorApp",
    ],
    prompts: [
      {
        id: "p1",
        question: "Which indicator of compromise is present in these timestamps?",
        options: ["Impossible travel", "Out-of-cycle patching", "Buffer overflow"],
        correctIndex: 0,
      },
      {
        id: "p2",
        question: "What immediate remediation is required for `j.miller`?",
        options: [
          "Revoke active sessions, reset credentials, and remove the unauthorized MFA device",
          "Disable FIDO2 for all users",
          "Increase password expiration to 365 days",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "pbq-20",
    type: "log-analysis",
    domainId: 4,
    objectiveId: "4.9",
    title: "Firewall Port Scan Detection",
    scenario: "Examine the perimeter firewall deny log.",
    explanation:
      "External IP 192.0.2.88 probed sequential ports (21, 22, 23, 80, 443, 3389) against 10.0.1.10 within 2 seconds.",
    logs: [
      "DENY TCP 192.0.2.88:44101 -> 10.0.1.10:21",
      "DENY TCP 192.0.2.88:44102 -> 10.0.1.10:22",
      "DENY TCP 192.0.2.88:44103 -> 10.0.1.10:23",
      "DENY TCP 192.0.2.88:44104 -> 10.0.1.10:3389",
    ],
    prompts: [
      {
        id: "p1",
        question: "What reconnaissance activity is shown?",
        options: ["Active port scanning", "Passive OSINT lookup", "ARP poisoning"],
        correctIndex: 0,
      },
      {
        id: "p2",
        question: "Did the attacker establish a connection on port 3389?",
        options: ["No, the firewall denied the packet", "Yes, TCP 3389 succeeded"],
        correctIndex: 0,
      },
    ],
  },

  // ── 5 NETWORK DIAGRAM / ZONE PLACEMENT TASKS ──────────────────────────────
  {
    id: "pbq-21",
    type: "network-diagram",
    domainId: 3,
    objectiveId: "3.2",
    title: "Enterprise Security Zone Placement",
    scenario: "Assign each server or appliance to its proper network security zone.",
    explanation:
      "Public web servers sit in the DMZ/screened subnet; internal databases reside in the restricted internal tier; external WAF/edge firewall faces the internet.",
    zones: [
      { id: "edge", label: "Perimeter / Edge", description: "Internet-facing filtering layer" },
      { id: "dmz", label: "Screened Subnet (DMZ)", description: "Publicly reachable services isolated from LAN" },
      { id: "internal", label: "Restricted Internal Tier", description: "Core data & identity services" },
    ],
    devices: [
      { id: "d1", label: "Web Application Firewall (WAF)", correctZoneId: "edge" },
      { id: "d2", label: "Public Reverse Proxy / Web Server", correctZoneId: "dmz" },
      { id: "d3", label: "Customer SQL Database", correctZoneId: "internal" },
      { id: "d4", label: "Active Directory Domain Controller", correctZoneId: "internal" },
    ],
  },
  {
    id: "pbq-22",
    type: "network-diagram",
    domainId: 1,
    objectiveId: "1.2",
    title: "Zero Trust Architecture Planes",
    scenario: "Place each Zero Trust component into the Control Plane or Data Plane.",
    explanation:
      "The Policy Engine and Policy Administrator make dynamic trust decisions in the Control Plane; the Policy Enforcement Point and Subject/System operate in the Data Plane.",
    zones: [
      { id: "control", label: "Control Plane", description: "Policy evaluation & access decision" },
      { id: "data", label: "Data Plane", description: "Enforces decisions & carries workload traffic" },
    ],
    devices: [
      { id: "d1", label: "Policy Engine (PE)", correctZoneId: "control" },
      { id: "d2", label: "Policy Administrator (PA)", correctZoneId: "control" },
      { id: "d3", label: "Policy Enforcement Point (PEP)", correctZoneId: "data" },
      { id: "d4", label: "Subject / Target Enterprise Resource", correctZoneId: "data" },
    ],
  },
  {
    id: "pbq-23",
    type: "network-diagram",
    domainId: 3,
    objectiveId: "3.2",
    title: "Inline vs. Passive Monitoring Placement",
    scenario: "Assign each security tool to its proper traffic-path placement.",
    explanation:
      "IPS and NGFW sit inline to block malicious traffic; NIDS and NetFlow collectors receive mirrored/tap traffic passively without adding latency.",
    zones: [
      { id: "inline", label: "Inline Path", description: "Traffic flows through the device (can block)" },
      { id: "passive", label: "Passive / SPAN Tap", description: "Receives copied traffic (alert/observe only)" },
    ],
    devices: [
      { id: "d1", label: "Next-Generation Firewall (NGFW)", correctZoneId: "inline" },
      { id: "d2", label: "Intrusion Prevention System (IPS)", correctZoneId: "inline" },
      { id: "d3", label: "Network Intrusion Detection System (NIDS)", correctZoneId: "passive" },
      { id: "d4", label: "NetFlow / Packet Capture Sensor", correctZoneId: "passive" },
    ],
  },
  {
    id: "pbq-24",
    type: "network-diagram",
    domainId: 3,
    objectiveId: "3.4",
    title: "Resilient Power & Site Recovery Tiers",
    scenario: "Match each resilience component to its operational role.",
    explanation:
      "UPS bridges short outages immediately; diesel generators sustain extended outages; hot sites provide near-zero RTO failover.",
    zones: [
      { id: "immediate", label: "Immediate Bridge (0–15 min)", description: "Instantaneous battery/active failover" },
      { id: "extended", label: "Extended Continuity (Hours–Days)", description: "Sustained power or warm/cold recovery" },
    ],
    devices: [
      { id: "d1", label: "Uninterruptible Power Supply (UPS)", correctZoneId: "immediate" },
      { id: "d2", label: "Active-Active Hot Site", correctZoneId: "immediate" },
      { id: "d3", label: "Diesel Backup Generator", correctZoneId: "extended" },
      { id: "d4", label: "Cold Site Facility", correctZoneId: "extended" },
    ],
  },
  {
    id: "pbq-25",
    type: "network-diagram",
    domainId: 4,
    objectiveId: "4.1",
    title: "Enterprise 802.1X Authentication Roles",
    scenario: "Assign each device to its 802.1X / RADIUS role.",
    explanation:
      "The laptop is the Supplicant; the wireless AP or switch is the Authenticator; the RADIUS server is the Authentication Server.",
    zones: [
      { id: "sup", label: "Supplicant", description: "Client requesting network access" },
      { id: "auth", label: "Authenticator", description: "Network access device enforcing port state" },
      { id: "srv", label: "Authentication Server", description: "Validates credentials/certificates" },
    ],
    devices: [
      { id: "d1", label: "Corporate Laptop (EAP-TLS client)", correctZoneId: "sup" },
      { id: "d2", label: "Managed Access Switch", correctZoneId: "auth" },
      { id: "d3", label: "Enterprise Wireless AP", correctZoneId: "auth" },
      { id: "d4", label: "RADIUS / NPS Server", correctZoneId: "srv" },
    ],
  },
];
