import { Acronym } from "@/types/study";

const STOP_WORDS = new Set(["and", "of", "for", "to", "in", "on", "the", "over", "as", "with"]);

const SECURITY_LEXICON: Record<string, string[]> = {
  A: ["Access", "Active", "Advanced", "Algorithm", "Application", "Architecture", "Assessment", "Attribute", "Audit", "Authentication", "Authority", "Authorization", "Automated"],
  B: ["Backup", "Baseline", "Behavior", "Binary", "Biometric", "Block", "Border", "Bridge", "Broadcast", "Buffer", "Business"],
  C: ["Capability", "Certificate", "Chain", "Challenge", "Channel", "Cipher", "Classification", "Client", "Cloud", "Code", "Compliance", "Confidentiality", "Configuration", "Container", "Content", "Control", "Counter", "Credential", "Cross-site", "Cryptographic"],
  D: ["Data", "Database", "Decryption", "Default", "Defense", "Delegated", "Denial", "Deployment", "Detection", "Device", "Digital", "Directory", "Disaster", "Disclosure", "Discovery", "Discretionary", "Distributed", "Domain", "Dynamic"],
  E: ["Edge", "Electronic", "Embedded", "Emergency", "Encapsulated", "Encrypted", "Encryption", "Endpoint", "Enforcement", "Enterprise", "Enumeration", "Ephemeral", "Escalation", "Event", "Exchange", "Execution", "Extended", "Extensible", "External"],
  F: ["Factor", "Failover", "Failure", "Federated", "File", "Filtering", "Firewall", "Firmware", "Flow", "Forensic", "Forward", "Framework", "Function"],
  G: ["Gateway", "General", "Geographic", "Global", "Governance", "Group", "Guard"],
  H: ["Hardware", "Hash", "Hashed", "Header", "Heuristic", "High", "Host", "Host-based", "Hybrid", "Hypertext"],
  I: ["Identification", "Identity", "Impact", "Implicit", "Incident", "Indicator", "Industrial", "Information", "Infrastructure", "Initialization", "Inline", "Input", "Inspection", "Integrity", "Intelligence", "Interface", "Internal", "Internet", "Intrusion", "Isolation"],
  J: ["Journaling", "Jump", "Just-in-time"],
  K: ["Kernel", "Key", "Keystroke", "Knowledge"],
  L: ["Layer", "Least", "Legacy", "Lightweight", "Link", "List", "Local", "Log", "Logical", "Loss"],
  M: ["Machine", "Mail", "Malicious", "Management", "Mandatory", "Masking", "Master", "Media", "Memory", "Message", "Metadata", "Microsegmentation", "Mitigation", "Mobile", "Mode", "Module", "Monitoring", "Multifactor"],
  N: ["Network", "Network-based", "Next-generation", "Node", "Non-disclosure", "Non-repudiation", "Normalization"],
  O: ["Obfuscation", "Object", "Offline", "One-time", "Online", "Open", "Operating", "Operational", "Orchestration", "Organization", "Outbound", "Oversight"],
  P: ["Packet", "Parallel", "Passive", "Password", "Patch", "Payload", "Perimeter", "Permission", "Persistent", "Personal", "Physical", "Platform", "Point", "Policy", "Port", "Posture", "Preventive", "Privacy", "Private", "Privileged", "Procedure", "Process", "Protection", "Protocol", "Proxy", "Public"],
  Q: ["Quantitative", "Quarantine", "Query", "Queue"],
  R: ["Radio", "Random", "Rapid", "Rate", "Real-time", "Reconnaissance", "Recovery", "Redundant", "Registration", "Regulatory", "Relay", "Remote", "Replication", "Reporting", "Repository", "Request", "Resilience", "Resolution", "Resource", "Response", "Restricted", "Retention", "Revocation", "Risk", "Role-based", "Root", "Routing", "Rule-based"],
  S: ["Sandbox", "Sanitization", "Scanning", "Scheduled", "Screened", "Secret", "Secure", "Security", "Segmentation", "Self-signed", "Sensor", "Server", "Serverless", "Service", "Session", "Shared", "Shell", "Signature", "Signing", "Simple", "Single", "Site", "Snapshot", "Software", "Source", "Sovereignty", "Standard", "Static", "Storage", "Streaming", "Structured", "Subject", "Subnet", "Supervisory", "Supply", "Symmetric", "System"],
  T: ["Tabletop", "Tactics", "Target", "Technical", "Telemetry", "Temporal", "Terminal", "Testing", "Threat", "Threshold", "Ticket", "Time-based", "Token", "Tokenization", "Tracking", "Traffic", "Transfer", "Transport", "Traversal", "Trigger", "Trust", "Trusted", "Tunneling"],
  U: ["Unauthorized", "Unified", "Uninterruptible", "Universal", "Untrusted", "Update", "User", "Utility"],
  V: ["Validation", "Vault", "Vector", "Verification", "Version", "Virtual", "Visibility", "Voice", "Volume", "Vulnerability"],
  W: ["Web", "Weighted", "Wide", "Wildcard", "Wireless", "Work", "Workflow", "Workstation"],
  X: ["XML", "Extended"],
  Z: ["Zero", "Zone"],
};

function extractContentInitials(text: string): string {
  return text
    .split(/[\s/-]+/)
    .filter((w) => w.length > 0 && !STOP_WORDS.has(w.toLowerCase()))
    .map((w) => w[0].toUpperCase())
    .join("");
}

function synthesizePlausibleVariant(target: Acronym, existing: Set<string>): string | null {
  const tokens = target.fullName.split(" ");
  const contentIndices = tokens
    .map((t, idx) => ({ t, idx }))
    .filter(({ t }) => t.length > 1 && !STOP_WORDS.has(t.toLowerCase()) && /^[A-Za-z]/.test(t));

  if (contentIndices.length === 0) return null;

  for (let attempt = 0; attempt < 25; attempt++) {
    const mutated = [...tokens];
    // Mutate 1 to min(2, contentIndices.length) words so it stays closely plausible
    const swapCount =
      contentIndices.length >= 3 && attempt % 2 === 0 ? 2 : 1;
    const chosen = [...contentIndices]
      .sort(() => 0.5 - Math.random())
      .slice(0, swapCount);

    let changed = false;
    for (const { t, idx } of chosen) {
      const letter = t[0].toUpperCase();
      const candidates = (SECURITY_LEXICON[letter] ?? []).filter(
        (c) => c.toLowerCase() !== t.toLowerCase()
      );
      if (candidates.length > 0) {
        mutated[idx] = candidates[Math.floor(Math.random() * candidates.length)];
        changed = true;
      }
    }

    if (!changed) continue;
    const candidateStr = mutated.join(" ");
    if (!existing.has(candidateStr)) {
      return candidateStr;
    }
  }
  return null;
}

/**
 * Generates 4 multiple-choice options where distractors share the same
 * initialism / word structure as the target (including non-literal acronyms
 * like XDR -> Extended Detection and Response).
 */
export function buildPlausibleDrillOptions(
  target: Acronym,
  pool: Acronym[]
): string[] {
  const used = new Set<string>([target.fullName]);
  const distractors: string[] = [];

  const targetInitials = extractContentInitials(target.fullName);

  // 1. Prefer real acronyms from the list that share the same content initials (e.g. MAC, PAM, RBAC, SAN)
  const matchingReal = pool
    .filter(
      (a) =>
        a.id !== target.id &&
        !used.has(a.fullName) &&
        extractContentInitials(a.fullName) === targetInitials
    )
    .sort(() => 0.5 - Math.random());

  for (const item of matchingReal) {
    if (distractors.length >= 3) break;
    distractors.push(item.fullName);
    used.add(item.fullName);
  }

  // 2. Synthesize believable security expansions matching the exact initial letters
  let guard = 0;
  while (distractors.length < 3 && guard < 30) {
    guard++;
    const variant = synthesizePlausibleVariant(target, used);
    if (variant) {
      distractors.push(variant);
      used.add(variant);
    }
  }

  // 3. Fallback only if needed: same starting letter from the same domain
  if (distractors.length < 3) {
    const firstChar = target.fullName[0]?.toUpperCase();
    const fallback = pool
      .filter(
        (a) =>
          a.id !== target.id &&
          !used.has(a.fullName) &&
          a.fullName[0]?.toUpperCase() === firstChar
      )
      .sort(() => 0.5 - Math.random());
    for (const item of fallback) {
      if (distractors.length >= 3) break;
      distractors.push(item.fullName);
      used.add(item.fullName);
    }
  }

  return [target.fullName, ...distractors].sort(() => 0.5 - Math.random());
}
