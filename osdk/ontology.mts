import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGamekaArtifact = defineObject({
  apiName: "GamekaArtifact",
  displayName: "Gameka Artifact",
  pluralDisplayName: "Gameka Artifacts",
  description: "A versioned artifact produced by the gameka game-generation pipeline, tracked through its lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactId: str(),
    artifactName: str(),
    sourceRevision: str(),
    byteSize: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaFunction = defineObject({
  apiName: "KotobaFunction",
  displayName: "Kotoba Function",
  pluralDisplayName: "Kotoba Functions",
  description: "A TypeScript function defined in the kotoba/ module that participates in the game-generation pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    functionId: str(),
    functionName: str(),
    modulePath: str(),
    testCoverage: dbl(),
    isPure: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcEndpoint = defineObject({
  apiName: "XrpcEndpoint",
  displayName: "XRPC Endpoint",
  pluralDisplayName: "XRPC Endpoints",
  description: "An XRPC endpoint exposed by the Cloudflare Worker adapter that surfaces Kotoba functions over the ATProto XRPC protocol.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointId: str(),
    endpointPath: str(),
    workerName: str(),
    deployedAt: ts(),
    requestCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLifecycleState = defineObject({
  apiName: "LifecycleState",
  displayName: "Lifecycle State",
  pluralDisplayName: "Lifecycle States",
  description: "A named state in the artifact lifecycle (e.g. DRAFT, VALIDATE_ONLY, VALIDATE_AND_EXECUTE, LOCKED).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stateId: str(),
    stateName: str(),
    isTerminal: bool(),
    enteredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAutomationRule = defineObject({
  apiName: "AutomationRule",
  displayName: "Automation Rule",
  pluralDisplayName: "Automation Rules",
  description: "A declarative rule that triggers automatic transitions or validations when conditions are met on pipeline artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleId: str(),
    ruleName: str(),
    triggerCondition: str(),
    isActive: bool(),
    lastFiredAt: ts(),
    fireCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record of a RisingWave or schema migration applied to the gameka pipeline data layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationId: str(),
    migrationName: str(),
    appliedAt: ts(),
    isReversible: bool(),
    affectedTables: int(),
    status: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkArtifactHasLifecycleState = defineLink({
  apiName: "artifactHasLifecycleState",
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

export const linkKotobaFunctionExposedBy = defineLink({
  apiName: "kotobaFunctionExposedBy",
  one: {
    object: objKotobaFunction,
    metadata: {
      apiName: "exposedEndpoints",
      displayName: "exposedEndpoints",
      pluralDisplayName: "exposedEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "function",
      displayName: "function",
      pluralDisplayName: "function",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAutomationRuleGoverns = defineLink({
  apiName: "automationRuleGoverns",
  one: {
    object: objAutomationRule,
    metadata: {
      apiName: "governedArtifacts",
      displayName: "governedArtifacts",
      pluralDisplayName: "governedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGamekaArtifact,
    metadata: {
      apiName: "governingRule",
      displayName: "governingRule",
      pluralDisplayName: "governingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationAffectsEndpoint = defineLink({
  apiName: "migrationAffectsEndpoint",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "affectedEndpoints",
      displayName: "affectedEndpoints",
      pluralDisplayName: "affectedEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "affectingMigration",
      displayName: "affectingMigration",
      pluralDisplayName: "affectingMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLifecycleStateTriggersRule = defineLink({
  apiName: "lifecycleStateTriggersRule",
  one: {
    object: objLifecycleState,
    metadata: {
      apiName: "triggeredRules",
      displayName: "triggeredRules",
      pluralDisplayName: "triggeredRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAutomationRule,
    metadata: {
      apiName: "triggeringState",
      displayName: "triggeringState",
      pluralDisplayName: "triggeringState",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "gamekaPipelineToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "gamekaPipelineGovernedRecords",
      displayName: "gamekaPipelineGovernedRecords",
      pluralDisplayName: "gamekaPipelineGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGamekaArtifact,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "gamekaPipelineToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "gamekaPipelineDomainItems",
      displayName: "gamekaPipelineDomainItems",
      pluralDisplayName: "gamekaPipelineDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGamekaArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPromoteArtifactState = defineCreateObjectAction({
  objectType: objGamekaArtifact,
  apiName: "promote-artifact-state",
  displayName: "Promote Artifact State",
  description: "Advance a GamekaArtifact to the next allowed LifecycleState, enforcing validation digest binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactId: reqStr(),
    artifactName: reqStr(),
    sourceRevision: reqStr(),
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
  description: "Transition an artifact into a terminal LOCKED state, preventing further mutations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactId: reqStr(),
    artifactName: reqStr(),
    sourceRevision: reqStr(),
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
  description: "Deploy or redeploy an XRPC endpoint to the Cloudflare Worker, updating deployedAt and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointId: reqStr(),
    endpointPath: reqStr(),
    workerName: reqStr(),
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
  description: "Create or update an automation rule with its trigger condition and activation flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleId: reqStr(),
    ruleName: reqStr(),
    triggerCondition: reqStr(),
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
  description: "Record the application of a RisingWave migration, setting appliedAt and status to APPLIED.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationId: reqStr(),
    migrationName: reqStr(),
    appliedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotobaFunction = defineCreateObjectAction({
  objectType: objKotobaFunction,
  apiName: "validate-kotoba-function",
  displayName: "Validate Kotoba Function",
  description: "Run the test suite against a Kotoba function and update testCoverage and isPure flags.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    functionId: reqStr(),
    functionName: reqStr(),
    modulePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
