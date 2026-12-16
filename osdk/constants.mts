export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kekkai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kekkai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kekkaitailnetgovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKekkai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kekkai Tailnet Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "A zero-trust mesh control-plane ontology modelling blueprint phases, policy rules, netmap envelopes, payment gates, tailnet nodes, and append-only audit ledgers for the kekkai governed coordination su" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kekkaiTailnetGovernanceToRepositoryAnchor",
    "fromObject": "BlueprintPhase",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kekkaiTailnetGovernanceToCanonicalParent",
    "fromObject": "BlueprintPhase",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/kekkai-tailnet-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BlueprintPhase": "entityId",
  "KekkaiPolicyRule": "entityId",
  "NetmapEnvelope": "entityId",
  "PaymentGate": "entityId",
  "TailnetNode": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "advance-blueprint-phase": {
    "objectType": "BlueprintPhase",
    "primaryKey": "entityId"
  },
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
  "register-tailnet-node": {
    "objectType": "TailnetNode",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
