import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateProductionBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bondingMethod: {
      displayName: 'BondingMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fiberComposition: {
      displayName: 'FiberComposition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    formingMethod: {
      displayName: 'FormingMethod';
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
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    productionTimestamp: {
      displayName: 'ProductionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetBasisWeightGsm: {
      displayName: 'TargetBasisWeightGsm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    targetTensileStrengthKn: {
      displayName: 'TargetTensileStrengthKn';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Creates a new production batch with target quality parameters and assigns it to a production line.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly bondingMethod: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiberComposition: ActionParam.PrimitiveType<'string'>;

    readonly formingMethod: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly productionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetBasisWeightGsm?: ActionParam.PrimitiveType<'double'> | null;

    readonly targetTensileStrengthKn?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new production batch with target quality parameters and assigns it to a production line.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateProductionBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateProductionBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new production batch with target quality parameters and assigns it to a production line.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"string">} bondingMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fiberComposition
 * @param {ActionParam.PrimitiveType<"string">} formingMethod
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [productionTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} [targetBasisWeightGsm]
 * @param {ActionParam.PrimitiveType<"double">} [targetTensileStrengthKn]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateProductionBatch extends ActionDefinition<initiateProductionBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateProductionBatch';
    description: 'Creates a new production batch with target quality parameters and assigns it to a production line.';
    displayName: 'Initiate Production Batch';
    modifiedEntities: {
      FabricProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateProductionBatch.ParamsDefinition;
    rid: 'ri.action.initiate-production-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-production-batch';

    signatures: initiateProductionBatch.Signatures;
  };
  apiName: 'initiateProductionBatch';
  type: 'action';
  unsanitizedApiName: 'initiate-production-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateProductionBatch: initiateProductionBatch = {
  apiName: 'initiateProductionBatch',
  type: 'action',
  unsanitizedApiName: 'initiate-production-batch',
  osdkMetadata: $osdkMetadata,
};
