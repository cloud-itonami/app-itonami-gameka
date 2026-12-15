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
  description: "Common governed interface for cloud-itonami/app-itonami-gameka under ADR-2608130100 and ADR-0093.",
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

export const objGamekaArtifact = defineObject({
  apiName: "GamekaArtifact",
  displayName: "Gameka Artifact",
  pluralDisplayName: "Gameka Artifacts",
  description: "A versioned artifact produced by the game-generation pipeline, tracked through its lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    pipelineStage: str(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLifecycleState = defineObject({
  apiName: "LifecycleState",
  displayName: "Lifecycle State",
  pluralDisplayName: "Lifecycle States",
  description: "A named state in the kotoba lifecycle machine that governs artifact transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stateName: str(),
    isTerminal: bool(),
    transitionCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAutomationRule = defineObject({
  apiName: "AutomationRule",
  displayName: "Automation Rule",
  pluralDisplayName: "Automation Rules",
  description: "A deterministic scaffolding rule defined in kotoba/src/automation.ts that triggers on lifecycle transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    triggerState: str(),
    isDeterministic: bool(),
    executionOrder: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcEndpoint = defineObject({
  apiName: "XrpcEndpoint",
  displayName: "XRPC Endpoint",
  pluralDisplayName: "XRPC Endpoints",
  description: "An XRPC endpoint exposed by the xrpc-adapter Cloudflare Worker to surface kotoba functions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointPath: str(),
    boundFunction: str(),
    isPublic: bool(),
    requestCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaFunction = defineObject({
  apiName: "KotobaFunction",
  displayName: "Kotoba Function",
  pluralDisplayName: "Kotoba Functions",
  description: "One of the 13 deterministic scaffolding functions defined in the kotoba module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    functionName: str(),
    sourceFile: str(),
    isScaffoldOnly: bool(),
    avgLatencyMs: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record of a schema or data migration tracked in migration.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationId: str(),
    appliedAt: ts(),
    isReversible: bool(),
    affectedEntities: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkArtifactLifecycleState = defineLink({
  apiName: "artifactLifecycleState",
  one: {
    object: objGamekaArtifact,
    metadata: {
      apiName: "lifecycleStates",
      displayName: "lifecycleStates",
      pluralDisplayName: "lifecycleStates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLifecycleState,
    metadata: {
      apiName: "artifact",
      displayName: "artifact",
      pluralDisplayName: "artifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLifecycleAutomationRule = defineLink({
  apiName: "lifecycleAutomationRule",
  one: {
    object: objLifecycleState,
    metadata: {
      apiName: "automationRules",
      displayName: "automationRules",
      pluralDisplayName: "automationRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAutomationRule,
    metadata: {
      apiName: "triggerStateRef2",
      displayName: "triggerStateRef2",
      pluralDisplayName: "triggerStateRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFunctionXrpcEndpoint = defineLink({
  apiName: "functionXrpcEndpoint",
  one: {
    object: objKotobaFunction,
    metadata: {
      apiName: "xrpcEndpoints",
      displayName: "xrpcEndpoints",
      pluralDisplayName: "xrpcEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "boundFunctionRef3",
      displayName: "boundFunctionRef3",
      pluralDisplayName: "boundFunctionRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactMigrationRecord = defineLink({
  apiName: "artifactMigrationRecord",
  one: {
    object: objGamekaArtifact,
    metadata: {
      apiName: "migrationRecords",
      displayName: "migrationRecords",
      pluralDisplayName: "migrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationRecord,
    metadata: {
      apiName: "artifact",
      displayName: "artifact",
      pluralDisplayName: "artifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAutomationRuleKotobaFunction = defineLink({
  apiName: "automationRuleKotobaFunction",
  one: {
    object: objAutomationRule,
    metadata: {
      apiName: "kotobaFunctions",
      displayName: "kotobaFunctions",
      pluralDisplayName: "kotobaFunctions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaFunction,
    metadata: {
      apiName: "triggeredBy",
      displayName: "triggeredBy",
      pluralDisplayName: "triggeredBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPromoteArtifactState = defineCreateObjectAction({
  objectType: objGamekaArtifact,
  apiName: "promote-artifact-state",
  displayName: "Promote Artifact State",
  description: "Advance the artifact to the next lifecycle state, enforcing transition rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    pipelineStage: reqStr(),
    isLocked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAutomationRule = defineCreateObjectAction({
  objectType: objAutomationRule,
  apiName: "register-automation-rule",
  displayName: "Register Automation Rule",
  description: "Create or update an automation rule bound to a lifecycle state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    triggerState: reqStr(),
    isDeterministic: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployXrpcEndpoint = defineCreateObjectAction({
  objectType: objXrpcEndpoint,
  apiName: "deploy-xrpc-endpoint",
  displayName: "Deploy XRPC Endpoint",
  description: "Publish or update an XRPC endpoint in the Cloudflare Worker adapter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointPath: reqStr(),
    boundFunction: reqStr(),
    isPublic: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLockArtifact = defineCreateObjectAction({
  objectType: objGamekaArtifact,
  apiName: "lock-artifact",
  displayName: "Lock Artifact",
  description: "Lock the artifact to prevent further mutations, typically after review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    pipelineStage: reqStr(),
    isLocked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyMigration = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "apply-migration",
  displayName: "Apply Migration",
  description: "Record and apply a schema migration to the pipeline data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationId: reqStr(),
    appliedAt: reqTs(),
    isReversible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
