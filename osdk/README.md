<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kekkai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kekkai-v1`
- **Display Name**: Kekkai Tailnet Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kekkaiTailnetGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kekkaiTailnetGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BlueprintPhase` (PK: `entityId`) — A discrete phase in the Open Business Blueprint lifecycle for the kekkai mount, tracking progression from partial to implemented.
- `KekkaiPolicyRule` (PK: `entityId`) — A deny-by-default ACL rule evaluated by the kekkai.acl pure function shared with the TailnetGovernor.
- `NetmapEnvelope` (PK: `entityId`) — An Ed25519-signed netmap envelope published by the control plane and verified at the edge by this mount.
- `PaymentGate` (PK: `entityId`) — An x402 payment gate that charges for metered API access via the X402 facilitator.
- `TailnetNode` (PK: `entityId`) — A registered node in the zero-trust mesh overlay, tracked for admission and routing state.
- `AuditLedgerEntry` (PK: `entityId`) — An append-only ledger entry recording governance decisions, policy evaluations, and payment events.
