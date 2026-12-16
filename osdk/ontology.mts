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

export const objActorDefinition = defineObject({
  apiName: "ActorDefinition",
  displayName: "Actor Definition",
  pluralDisplayName: "Actor Definitions",
  description: "A registered actor in the tsugite Kotoba mesh, defining triggers, capabilities, and placement zone.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    appVersion: str(),
    placementZone: str(),
    placementTier: str(),
    requiredCapabilities: str(),
    triggerTopic: str(),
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

export const objKotobaMethod = defineObject({
  apiName: "KotobaMethod",
  displayName: "Kotoba Method",
  pluralDisplayName: "Kotoba Methods",
  description: "A Kotoba method definition within the tsugite application, such as analyze, autorun, coverage_report, datom_emit, ie_flow, mesh, social, or kotoba.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    methodName: str(),
    sourcePath: str(),
    scale: int(),
    isDeprecated: bool(),
    lastModifiedAt: ts(),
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

export const objDatomEmission = defineObject({
  apiName: "DatomEmission",
  displayName: "Datom Emission",
  pluralDisplayName: "Datom Emissions",
  description: "A datom transaction emitted by the tsugite system, recording entity-attribute-value triples for the Kotoba graph database.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionId: str(),
    datomCount: int(),
    emittedAt: ts(),
    isCommitted: bool(),
    sourceMethod: str(),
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

export const objIeFlowPipeline = defineObject({
  apiName: "IeFlowPipeline",
  displayName: "IE Flow Pipeline",
  pluralDisplayName: "IE Flow Pipelines",
  description: "An information-extraction flow pipeline that orchestrates multi-stage data processing within the tsugite application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    stageCount: int(),
    currentStage: int(),
    isRunning: bool(),
    startedAt: ts(),
    completedAt: ts(),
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

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "A generated coverage report summarizing test and method coverage across the tsugite repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportName: str(),
    totalMethods: int(),
    coveredMethods: int(),
    coverageRatio: dbl(),
    generatedAt: ts(),
    isStale: bool(),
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

export const objSocialPostState = defineObject({
  apiName: "SocialPostState",
  displayName: "Social Post State",
  pluralDisplayName: "Social Post States",
  description: "A state machine record tracking the lifecycle of a social post within the tsugite social module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postId: str(),
    currentState: str(),
    previousState: str(),
    transitionCount: int(),
    lastTransitionAt: ts(),
    isLocked: bool(),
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

export const linkActorDefinesMethod = defineLink({
  apiName: "actorDefinesMethod",
  one: {
    object: objActorDefinition,
    metadata: {
      apiName: "ownedMethods",
      displayName: "ownedMethods",
      pluralDisplayName: "ownedMethods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaMethod,
    metadata: {
      apiName: "definingActor",
      displayName: "definingActor",
      pluralDisplayName: "definingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMethodProducesDatom = defineLink({
  apiName: "methodProducesDatom",
  one: {
    object: objKotobaMethod,
    metadata: {
      apiName: "producedEmissions",
      displayName: "producedEmissions",
      pluralDisplayName: "producedEmissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomEmission,
    metadata: {
      apiName: "producingMethod",
      displayName: "producingMethod",
      pluralDisplayName: "producingMethod",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMethodInvokesPipeline = defineLink({
  apiName: "methodInvokesPipeline",
  one: {
    object: objKotobaMethod,
    metadata: {
      apiName: "invokedPipelines",
      displayName: "invokedPipelines",
      pluralDisplayName: "invokedPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIeFlowPipeline,
    metadata: {
      apiName: "invokingMethod",
      displayName: "invokingMethod",
      pluralDisplayName: "invokingMethod",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMethodCoveredByReport = defineLink({
  apiName: "methodCoveredByReport",
  one: {
    object: objKotobaMethod,
    metadata: {
      apiName: "coveringReports",
      displayName: "coveringReports",
      pluralDisplayName: "coveringReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageReport,
    metadata: {
      apiName: "coveredMethodsRef4",
      displayName: "coveredMethodsRef4",
      pluralDisplayName: "coveredMethodsRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorDrivesSocialPost = defineLink({
  apiName: "actorDrivesSocialPost",
  one: {
    object: objActorDefinition,
    metadata: {
      apiName: "managedPosts",
      displayName: "managedPosts",
      pluralDisplayName: "managedPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPostState,
    metadata: {
      apiName: "drivingActor",
      displayName: "drivingActor",
      pluralDisplayName: "drivingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tsugiteOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tsugiteOntologyGovernedRecords",
      displayName: "tsugiteOntologyGovernedRecords",
      pluralDisplayName: "tsugiteOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorDefinition,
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
  apiName: "tsugiteOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tsugiteOntologyDomainItems",
      displayName: "tsugiteOntologyDomainItems",
      pluralDisplayName: "tsugiteOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterActorDefinition = defineCreateObjectAction({
  objectType: objActorDefinition,
  apiName: "register-actor-definition",
  displayName: "Register Actor Definition",
  description: "Registers a new actor in the tsugite Kotoba mesh with trigger topic, capabilities, and placement zone.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    appVersion: reqStr(),
    placementZone: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateKotobaMethod = defineCreateObjectAction({
  objectType: objKotobaMethod,
  apiName: "deprecate-kotoba-method",
  displayName: "Deprecate Kotoba Method",
  description: "Marks a Kotoba method as deprecated, preventing new invocations while preserving existing references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    methodName: reqStr(),
    sourcePath: reqStr(),
    scale: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitDatomTransaction = defineCreateObjectAction({
  objectType: objDatomEmission,
  apiName: "emit-datom-transaction",
  displayName: "Emit Datom Transaction",
  description: "Creates a new datom emission record capturing entity-attribute-value triples for the Kotoba graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionId: reqStr(),
    datomCount: reqInt(),
    emittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteIeFlowPipeline = defineCreateObjectAction({
  objectType: objIeFlowPipeline,
  apiName: "execute-ie-flow-pipeline",
  displayName: "Execute IE Flow Pipeline",
  description: "Initiates or advances the execution of an information-extraction flow pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    stageCount: reqInt(),
    currentStage: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCoverageReport = defineCreateObjectAction({
  objectType: objCoverageReport,
  apiName: "generate-coverage-report",
  displayName: "Generate Coverage Report",
  description: "Produces a new coverage report by analyzing test coverage across all Kotoba methods.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportName: reqStr(),
    totalMethods: reqInt(),
    coveredMethods: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionSocialPostState = defineCreateObjectAction({
  objectType: objSocialPostState,
  apiName: "transition-social-post-state",
  displayName: "Transition Social Post State",
  description: "Advances a social post to the next valid state in the state machine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postId: reqStr(),
    currentState: reqStr(),
    previousState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
