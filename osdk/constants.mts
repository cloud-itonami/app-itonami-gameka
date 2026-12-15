export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gameka" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gameka-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gamekapipeline" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGameka" as const;
export const ONTOLOGY_DISPLAY_NAME = "Gameka Pipeline Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the game-generation pipeline artifacts, lifecycle states, and automation scaffolding managed by the kotoba and xrpc-adapter modules." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gameka-pipeline-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GamekaArtifact": "entityId",
  "LifecycleState": "entityId",
  "AutomationRule": "entityId",
  "XrpcEndpoint": "entityId",
  "KotobaFunction": "entityId",
  "MigrationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "promote-artifact-state": {
    "objectType": "GamekaArtifact",
    "primaryKey": "entityId"
  },
  "register-automation-rule": {
    "objectType": "AutomationRule",
    "primaryKey": "entityId"
  },
  "deploy-xrpc-endpoint": {
    "objectType": "XrpcEndpoint",
    "primaryKey": "entityId"
  },
  "lock-artifact": {
    "objectType": "GamekaArtifact",
    "primaryKey": "entityId"
  },
  "apply-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
