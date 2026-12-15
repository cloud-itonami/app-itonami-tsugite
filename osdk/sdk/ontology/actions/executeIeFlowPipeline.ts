import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeIeFlowPipeline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    errorCount: {
      displayName: 'ErrorCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRunning: {
      displayName: 'IsRunning';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pipelineName: {
      displayName: 'PipelineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceMethod: {
      displayName: 'SourceMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stageCount: {
      displayName: 'StageCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers execution of an IE-flow pipeline, invoking the entry-point method and processing through all defined stages.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly errorCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRunning?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pipelineName: ActionParam.PrimitiveType<'string'>;

    readonly sourceMethod: ActionParam.PrimitiveType<'string'>;

    readonly stageCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers execution of an IE-flow pipeline, invoking the entry-point method and processing through all defined stages.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeIeFlowPipeline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeIeFlowPipeline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers execution of an IE-flow pipeline, invoking the entry-point method and processing through all defined stages.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [errorCount]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRunning]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} pipelineName
 * @param {ActionParam.PrimitiveType<"string">} sourceMethod
 * @param {ActionParam.PrimitiveType<"integer">} stageCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeIeFlowPipeline extends ActionDefinition<executeIeFlowPipeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeIeFlowPipeline';
    description: 'Triggers execution of an IE-flow pipeline, invoking the entry-point method and processing through all defined stages.';
    displayName: 'Execute IE-Flow Pipeline';
    modifiedEntities: {
      IeFlowPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: executeIeFlowPipeline.ParamsDefinition;
    rid: 'ri.action.execute-ie-flow-pipeline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-ie-flow-pipeline';

    signatures: executeIeFlowPipeline.Signatures;
  };
  apiName: 'executeIeFlowPipeline';
  type: 'action';
  unsanitizedApiName: 'execute-ie-flow-pipeline';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeIeFlowPipeline: executeIeFlowPipeline = {
  apiName: 'executeIeFlowPipeline',
  type: 'action',
  unsanitizedApiName: 'execute-ie-flow-pipeline',
  osdkMetadata: $osdkMetadata,
};
