export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kekkai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kekkai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kekkaigovernedtailnet" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKekkai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kekkai Governed Tailnet Ontology" as const;
export const ONTOLOGY_SUMMARY = "A zero-trust overlay network ontology modelling the public, key-less half of the kekkai mesh control plane — policy evaluation, envelope verification, payment gating, and audit-ledger recording for go" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kekkai-governed-tailnet-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KekkaiPolicyRule": "entityId",
  "NetmapEnvelope": "entityId",
  "PaymentGate": "entityId",
  "AuditLedgerEntry": "entityId",
  "TailnetNode": "entityId",
  "BlueprintPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-policy-rule": {
    "objectType": "KekkaiPolicyRule",
    "primaryKey": "entityId"
  },
  "verify-netmap-envelope": {
    "objectType": "NetmapEnvelope",
    "primaryKey": "entityId"
  },
  "charge-payment-gate": {
    "objectType": "PaymentGate",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "register-tailnet-node": {
    "objectType": "TailnetNode",
    "primaryKey": "entityId"
  },
  "advance-blueprint-phase": {
    "objectType": "BlueprintPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
