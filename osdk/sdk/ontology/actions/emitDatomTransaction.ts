import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitDatomTransaction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datomA: {
      displayName: 'DatomA';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    datomE: {
      displayName: 'DatomE';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    datomTx: {
      displayName: 'DatomTx';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    datomV: {
      displayName: 'DatomV';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    emittedAt: {
      displayName: 'EmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Records a new datom emission event with its transaction, entity, attribute, and value for the Kotoba datom store.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomA: ActionParam.PrimitiveType<'integer'>;

    readonly datomE: ActionParam.PrimitiveType<'integer'>;

    readonly datomTx: ActionParam.PrimitiveType<'integer'>;

    readonly datomV?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new datom emission event with its transaction, entity, attribute, and value for the Kotoba datom store.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitDatomTransaction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitDatomTransaction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new datom emission event with its transaction, entity, attribute, and value for the Kotoba datom store.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} datomA
 * @param {ActionParam.PrimitiveType<"integer">} datomE
 * @param {ActionParam.PrimitiveType<"integer">} datomTx
 * @param {ActionParam.PrimitiveType<"string">} [datomV]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [emittedAt]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitDatomTransaction extends ActionDefinition<emitDatomTransaction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitDatomTransaction';
    description: 'Records a new datom emission event with its transaction, entity, attribute, and value for the Kotoba datom store.';
    displayName: 'Emit Datom Transaction';
    modifiedEntities: {
      DatomEmission: {
        created: true;
        modified: false;
      };
    };
    parameters: emitDatomTransaction.ParamsDefinition;
    rid: 'ri.action.emit-datom-transaction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-datom-transaction';

    signatures: emitDatomTransaction.Signatures;
  };
  apiName: 'emitDatomTransaction';
  type: 'action';
  unsanitizedApiName: 'emit-datom-transaction';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitDatomTransaction: emitDatomTransaction = {
  apiName: 'emitDatomTransaction',
  type: 'action',
  unsanitizedApiName: 'emit-datom-transaction',
  osdkMetadata: $osdkMetadata,
};
