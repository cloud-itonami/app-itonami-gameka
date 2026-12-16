<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-gameka — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-gameka-v1`
- **Display Name**: Gameka Pipeline Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `gamekaPipelineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `gamekaPipelineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `GamekaArtifact` (PK: `entityId`) — A versioned artifact produced by the gameka game-generation pipeline, tracked through its lifecycle.
- `KotobaFunction` (PK: `entityId`) — A TypeScript function defined in the kotoba/ module that participates in the game-generation pipeline.
- `XrpcEndpoint` (PK: `entityId`) — An XRPC endpoint exposed by the Cloudflare Worker adapter that surfaces Kotoba functions over the ATProto XRPC protocol.
- `LifecycleState` (PK: `entityId`) — A named state in the artifact lifecycle (e.g. DRAFT, VALIDATE_ONLY, VALIDATE_AND_EXECUTE, LOCKED).
- `AutomationRule` (PK: `entityId`) — A declarative rule that triggers automatic transitions or validations when conditions are met on pipeline artifacts.
- `MigrationRecord` (PK: `entityId`) — A record of a RisingWave or schema migration applied to the gameka pipeline data layer.
