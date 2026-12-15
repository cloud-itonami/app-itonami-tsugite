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
  description: "Common governed interface for cloud-itonami/app-itonami-tsugite under ADR-2608130100 and ADR-0093.",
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

export const objActorDefinition = defineObject({
  apiName: "ActorDefinition",
  displayName: "Actor Definition",
  pluralDisplayName: "Actor Definitions",
  description: "A Kotoba actor component registered in the tsugite mesh, bound to a source file and trigger topic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    sourcePath: str(),
    scale: int(),
    triggerTopic: str(),
    requiredCapabilities: str(),
    placementTier: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIeFlowPipeline = defineObject({
  apiName: "IeFlowPipeline",
  displayName: "IE-Flow Pipeline",
  pluralDisplayName: "IE-Flow Pipelines",
  description: "An information-exchange flow pipeline that orchestrates method invocations across the tsugite mesh.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    sourceMethod: str(),
    stageCount: int(),
    isRunning: bool(),
    lastRunAt: ts(),
    errorCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomEmission = defineObject({
  apiName: "DatomEmission",
  displayName: "Datom Emission",
  pluralDisplayName: "Datom Emissions",
  description: "A single datom emission event produced by the tsugite datom_emit method, representing a fact assertion in the Kotoba datom store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomTx: int(),
    datomE: int(),
    datomA: int(),
    datomV: str(),
    emittedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPostState = defineObject({
  apiName: "SocialPostState",
  displayName: "Social Post State",
  pluralDisplayName: "Social Post States",
  description: "A state-machine record tracking the lifecycle of a social post within the tsugite social module.",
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
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "A generated coverage report from the tsugite coverage_report method, measuring test and code coverage across the repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportName: str(),
    lineCoverage: dbl(),
    branchCoverage: dbl(),
    totalTestsRun: int(),
    testsPassed: int(),
    testsFailed: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaMethod = defineObject({
  apiName: "KotobaMethod",
  displayName: "Kotoba Method",
  pluralDisplayName: "Kotoba Methods",
  description: "A Kotoba method definition within the tsugite source tree, representing a callable unit of logic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    methodName: str(),
    sourceFile: str(),
    namespace: str(),
    invocationCount: int(),
    avgDurationMs: dbl(),
    isDeprecated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorTriggersPipeline = defineLink({
  apiName: "actorTriggersPipeline",
  one: {
    object: objActorDefinition,
    metadata: {
      apiName: "triggeredPipelines",
      displayName: "triggeredPipelines",
      pluralDisplayName: "triggeredPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIeFlowPipeline,
    metadata: {
      apiName: "triggeringActor",
      displayName: "triggeringActor",
      pluralDisplayName: "triggeringActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineEmitsDatom = defineLink({
  apiName: "pipelineEmitsDatom",
  one: {
    object: objIeFlowPipeline,
    metadata: {
      apiName: "emittedDatoms",
      displayName: "emittedDatoms",
      pluralDisplayName: "emittedDatoms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomEmission,
    metadata: {
      apiName: "emittingPipeline",
      displayName: "emittingPipeline",
      pluralDisplayName: "emittingPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMethodDrivesPipeline = defineLink({
  apiName: "methodDrivesPipeline",
  one: {
    object: objKotobaMethod,
    metadata: {
      apiName: "drivenPipelines",
      displayName: "drivenPipelines",
      pluralDisplayName: "drivenPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIeFlowPipeline,
    metadata: {
      apiName: "drivingMethod",
      displayName: "drivingMethod",
      pluralDisplayName: "drivingMethod",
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
      apiName: "coveredMethod",
      displayName: "coveredMethod",
      pluralDisplayName: "coveredMethod",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManagesSocialPost = defineLink({
  apiName: "actorManagesSocialPost",
  one: {
    object: objActorDefinition,
    metadata: {
      apiName: "managedPostStates",
      displayName: "managedPostStates",
      pluralDisplayName: "managedPostStates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPostState,
    metadata: {
      apiName: "managingActor",
      displayName: "managingActor",
      pluralDisplayName: "managingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterActorDefinition = defineCreateObjectAction({
  objectType: objActorDefinition,
  apiName: "register-actor-definition",
  displayName: "Register Actor Definition",
  description: "Registers a new Kotoba actor component into the tsugite mesh with its source path, trigger topic, and placement constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    sourcePath: reqStr(),
    scale: reqInt(),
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
  displayName: "Execute IE-Flow Pipeline",
  description: "Triggers execution of an IE-flow pipeline, invoking the entry-point method and processing through all defined stages.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    sourceMethod: reqStr(),
    stageCount: reqInt(),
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
  description: "Records a new datom emission event with its transaction, entity, attribute, and value for the Kotoba datom store.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomTx: reqInt(),
    datomE: reqInt(),
    datomA: reqInt(),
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
  description: "Advances a social post to a new state in the state machine, recording the transition and locking if required.",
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

export const actionGenerateCoverageReport = defineCreateObjectAction({
  objectType: objCoverageReport,
  apiName: "generate-coverage-report",
  displayName: "Generate Coverage Report",
  description: "Runs the coverage_report method to produce a new coverage report measuring line, branch, and test coverage across the repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportName: reqStr(),
    lineCoverage: reqDbl(),
    branchCoverage: reqDbl(),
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
  description: "Marks a Kotoba method as deprecated, signaling that it should no longer be invoked in new pipelines.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    methodName: reqStr(),
    sourceFile: reqStr(),
    namespace: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
