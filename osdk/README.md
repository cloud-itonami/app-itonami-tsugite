<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tsugite — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tsugite-v1`
- **Display Name**: Tsugite Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tsugiteOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tsugiteOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorDefinition` (PK: `entityId`) — A registered actor in the tsugite Kotoba mesh, defining triggers, capabilities, and placement zone.
- `KotobaMethod` (PK: `entityId`) — A Kotoba method definition within the tsugite application, such as analyze, autorun, coverage_report, datom_emit, ie_flow, mesh, social, or kotoba.
- `DatomEmission` (PK: `entityId`) — A datom transaction emitted by the tsugite system, recording entity-attribute-value triples for the Kotoba graph database.
- `IeFlowPipeline` (PK: `entityId`) — An information-extraction flow pipeline that orchestrates multi-stage data processing within the tsugite application.
- `CoverageReport` (PK: `entityId`) — A generated coverage report summarizing test and method coverage across the tsugite repository.
- `SocialPostState` (PK: `entityId`) — A state machine record tracking the lifecycle of a social post within the tsugite social module.
