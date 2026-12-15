export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tsugite" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tsugite-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tsugiteactormesh" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTsugite" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tsugite Actor Mesh Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the tsugite Kotoba actor-mesh application, modeling actor lifecycle, IE-flow pipelines, datom emission, social-post state machines, and coverage reporting across edge-tier deployments." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tsugite-actor-mesh-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorDefinition": "entityId",
  "IeFlowPipeline": "entityId",
  "DatomEmission": "entityId",
  "SocialPostState": "entityId",
  "CoverageReport": "entityId",
  "KotobaMethod": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-actor-definition": {
    "objectType": "ActorDefinition",
    "primaryKey": "entityId"
  },
  "execute-ie-flow-pipeline": {
    "objectType": "IeFlowPipeline",
    "primaryKey": "entityId"
  },
  "emit-datom-transaction": {
    "objectType": "DatomEmission",
    "primaryKey": "entityId"
  },
  "transition-social-post-state": {
    "objectType": "SocialPostState",
    "primaryKey": "entityId"
  },
  "generate-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "entityId"
  },
  "deprecate-kotoba-method": {
    "objectType": "KotobaMethod",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
