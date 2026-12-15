import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deprecateKotobaMethod {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    avgDurationMs: {
      displayName: 'AvgDurationMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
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
    invocationCount: {
      displayName: 'InvocationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    isDeprecated: {
      displayName: 'IsDeprecated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    methodName: {
      displayName: 'MethodName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    namespace: {
      displayName: 'Namespace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceFile: {
      displayName: 'SourceFile';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Marks a Kotoba method as deprecated, signaling that it should no longer be invoked in new pipelines.
   */
  export interface Params {
    readonly avgDurationMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invocationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly isDeprecated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly methodName: ActionParam.PrimitiveType<'string'>;

    readonly namespace: ActionParam.PrimitiveType<'string'>;

    readonly sourceFile: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a Kotoba method as deprecated, signaling that it should no longer be invoked in new pipelines.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deprecateKotobaMethod.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deprecateKotobaMethod.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a Kotoba method as deprecated, signaling that it should no longer be invoked in new pipelines.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [avgDurationMs]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [invocationCount]
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeprecated]
 * @param {ActionParam.PrimitiveType<"string">} methodName
 * @param {ActionParam.PrimitiveType<"string">} namespace
 * @param {ActionParam.PrimitiveType<"string">} sourceFile
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deprecateKotobaMethod extends ActionDefinition<deprecateKotobaMethod.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deprecateKotobaMethod';
    description: 'Marks a Kotoba method as deprecated, signaling that it should no longer be invoked in new pipelines.';
    displayName: 'Deprecate Kotoba Method';
    modifiedEntities: {
      KotobaMethod: {
        created: true;
        modified: false;
      };
    };
    parameters: deprecateKotobaMethod.ParamsDefinition;
    rid: 'ri.action.deprecate-kotoba-method';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deprecate-kotoba-method';

    signatures: deprecateKotobaMethod.Signatures;
  };
  apiName: 'deprecateKotobaMethod';
  type: 'action';
  unsanitizedApiName: 'deprecate-kotoba-method';
  osdkMetadata: typeof $osdkMetadata;
}

export const deprecateKotobaMethod: deprecateKotobaMethod = {
  apiName: 'deprecateKotobaMethod',
  type: 'action',
  unsanitizedApiName: 'deprecate-kotoba-method',
  osdkMetadata: $osdkMetadata,
};
