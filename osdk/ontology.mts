import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kekkai under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKekkaiPolicyRule = defineObject({
  apiName: "KekkaiPolicyRule",
  displayName: "Kekkai Policy Rule",
  pluralDisplayName: "Kekkai Policy Rules",
  description: "A deny-by-default ACL rule evaluated by the kekkai.acl pure function, mirroring the same code the TailnetGovernor uses for admission decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    organisationBoundary: str(),
    refusalReasonCode: str(),
    denyByDefault: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetmapEnvelope = defineObject({
  apiName: "NetmapEnvelope",
  displayName: "Netmap Envelope",
  pluralDisplayName: "Netmap Envelopes",
  description: "An Ed25519-signed netmap envelope published by the control plane and verified at the edge by this mount.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signatureAlgorithm: str(),
    crossRepoByteParity: bool(),
    issuedAt: ts(),
    verifiedAt: ts(),
    verificationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaymentGate = defineObject({
  apiName: "PaymentGate",
  displayName: "Payment Gate",
  pluralDisplayName: "Payment Gates",
  description: "An x402 payment gate that meters access to paid endpoints such as /x402/acl/decide.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointPath: str(),
    facilitatorAddress: str(),
    isFree: bool(),
    lastChargeAt: ts(),
    chargeCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only ledger record capturing policy decisions, envelope verifications, and payment events for transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    outcome: str(),
    recordedAt: ts(),
    ledgerIndex: int(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTailnetNode = defineObject({
  apiName: "TailnetNode",
  displayName: "Tailnet Node",
  pluralDisplayName: "Tailnet Nodes",
  description: "A node in the kekkai mesh network, represented by its public identity and connection state within the governed tailnet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    connectionState: str(),
    lastSeenAt: ts(),
    isSelfHosted: bool(),
    noiseSessionActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintPhase = defineObject({
  apiName: "BlueprintPhase",
  displayName: "Blueprint Phase",
  pluralDisplayName: "Blueprint Phases",
  description: "A phase in the kekkai Open Business Blueprint lifecycle, tracking implementation status and governance milestones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    isPublicOss: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPolicyRuleEvaluatesNode = defineLink({
  apiName: "policyRuleEvaluatesNode",
  one: {
    object: objKekkaiPolicyRule,
    metadata: {
      apiName: "evaluatedNodes",
      displayName: "evaluatedNodes",
      pluralDisplayName: "evaluatedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTailnetNode,
    metadata: {
      apiName: "evaluatingRule",
      displayName: "evaluatingRule",
      pluralDisplayName: "evaluatingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNetmapEnvelopeCoversNode = defineLink({
  apiName: "netmapEnvelopeCoversNode",
  one: {
    object: objNetmapEnvelope,
    metadata: {
      apiName: "coveredNodes",
      displayName: "coveredNodes",
      pluralDisplayName: "coveredNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTailnetNode,
    metadata: {
      apiName: "coveringEnvelope",
      displayName: "coveringEnvelope",
      pluralDisplayName: "coveringEnvelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPaymentGateRecordsEntry = defineLink({
  apiName: "paymentGateRecordsEntry",
  one: {
    object: objPaymentGate,
    metadata: {
      apiName: "recordedEntries",
      displayName: "recordedEntries",
      pluralDisplayName: "recordedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordingGate",
      displayName: "recordingGate",
      pluralDisplayName: "recordingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyRuleProducesEntry = defineLink({
  apiName: "policyRuleProducesEntry",
  one: {
    object: objKekkaiPolicyRule,
    metadata: {
      apiName: "producedEntries",
      displayName: "producedEntries",
      pluralDisplayName: "producedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "producingRule",
      displayName: "producingRule",
      pluralDisplayName: "producingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintPhaseGovernsNode = defineLink({
  apiName: "blueprintPhaseGovernsNode",
  one: {
    object: objBlueprintPhase,
    metadata: {
      apiName: "governedNodes",
      displayName: "governedNodes",
      pluralDisplayName: "governedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTailnetNode,
    metadata: {
      apiName: "governingPhase",
      displayName: "governingPhase",
      pluralDisplayName: "governingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEvaluatePolicyRule = defineCreateObjectAction({
  objectType: objKekkaiPolicyRule,
  apiName: "evaluate-policy-rule",
  displayName: "Evaluate Policy Rule",
  description: "Re-evaluates a kekkai.acl policy rule against the current tailnet state, updating lastEvaluatedAt and recording the outcome in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    organisationBoundary: reqStr(),
    refusalReasonCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyNetmapEnvelope = defineCreateObjectAction({
  objectType: objNetmapEnvelope,
  apiName: "verify-netmap-envelope",
  displayName: "Verify Netmap Envelope",
  description: "Verifies the Ed25519 signature and cross-repo byte parity of a netmap envelope, updating verificationStatus and verifiedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signatureAlgorithm: reqStr(),
    crossRepoByteParity: reqBool(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionChargePaymentGate = defineCreateObjectAction({
  objectType: objPaymentGate,
  apiName: "charge-payment-gate",
  displayName: "Charge Payment Gate",
  description: "Processes an x402 payment charge through the gate, incrementing chargeCount and updating lastChargeAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointPath: reqStr(),
    facilitatorAddress: reqStr(),
    isFree: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends a new immutable entry to the append-only audit ledger, assigning the next ledgerIndex and sealing the record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    outcome: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterTailnetNode = defineCreateObjectAction({
  objectType: objTailnetNode,
  apiName: "register-tailnet-node",
  displayName: "Register Tailnet Node",
  description: "Registers a new node in the governed tailnet, establishing its MagicDNS name and initial connection state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    connectionState: reqStr(),
    lastSeenAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceBlueprintPhase = defineCreateObjectAction({
  objectType: objBlueprintPhase,
  apiName: "advance-blueprint-phase",
  displayName: "Advance Blueprint Phase",
  description: "Transitions a blueprint phase to the next status, recording startedAt or completedAt as appropriate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseStatus: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
