import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordQualityMeasurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementId: {
      displayName: 'MeasurementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    passFlag: {
      displayName: 'PassFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    testType: {
      displayName: 'TestType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    toleranceBand: {
      displayName: 'ToleranceBand';
      multiplicity: false;
      nullable: false;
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
   * Records a tensile-strength or basis-weight measurement against a batch and evaluates pass/fail.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly measurementId: ActionParam.PrimitiveType<'string'>;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly passFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly testType: ActionParam.PrimitiveType<'string'>;

    readonly toleranceBand: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a tensile-strength or basis-weight measurement against a batch and evaluates pass/fail.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordQualityMeasurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordQualityMeasurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a tensile-strength or basis-weight measurement against a batch and evaluates pass/fail.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"string">} measurementId
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [passFlag]
 * @param {ActionParam.PrimitiveType<"string">} testType
 * @param {ActionParam.PrimitiveType<"double">} toleranceBand
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordQualityMeasurement extends ActionDefinition<recordQualityMeasurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordQualityMeasurement';
    description: 'Records a tensile-strength or basis-weight measurement against a batch and evaluates pass/fail.';
    displayName: 'Record Quality Measurement';
    modifiedEntities: {
      QualityMeasurement: {
        created: true;
        modified: false;
      };
    };
    parameters: recordQualityMeasurement.ParamsDefinition;
    rid: 'ri.action.record-quality-measurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-quality-measurement';

    signatures: recordQualityMeasurement.Signatures;
  };
  apiName: 'recordQualityMeasurement';
  type: 'action';
  unsanitizedApiName: 'record-quality-measurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordQualityMeasurement: recordQualityMeasurement = {
  apiName: 'recordQualityMeasurement',
  type: 'action',
  unsanitizedApiName: 'record-quality-measurement',
  osdkMetadata: $osdkMetadata,
};
