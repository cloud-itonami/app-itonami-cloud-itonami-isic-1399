import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionLine } from './ProductionLine.js';
import type { QualityMeasurement } from './QualityMeasurement.js';
import type { RawMaterialLot } from './RawMaterialLot.js';
import type { PlantOperationPhase } from './PlantOperationPhase.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FabricProductionBatch {
  export type PropertyKeys =
    | 'batchId'
    | 'bondingMethod'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fiberComposition'
    | 'formingMethod'
    | 'governanceStatus'
    | 'phaseId'
    | 'productionTimestamp'
    | 'targetBasisWeightGsm'
    | 'targetTensileStrengthKn'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly measurements: QualityMeasurement.ObjectSet;
    readonly parentPhase: $SingleLinkAccessor<PlantOperationPhase>;
    readonly producedBatches: ProductionLine.ObjectSet;
    readonly sourceLots: RawMaterialLot.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BondingMethod'
     */
    readonly bondingMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FiberComposition'
     */
    readonly fiberComposition: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FormingMethod'
     */
    readonly formingMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductionTimestamp'
     */
    readonly productionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetBasisWeightGsm'
     */
    readonly targetBasisWeightGsm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetTensileStrengthKn'
     */
    readonly targetTensileStrengthKn: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FabricProductionBatch, FabricProductionBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FabricProductionBatch.Props = keyof FabricProductionBatch.Props,
  > = $Osdk.Instance<FabricProductionBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FabricProductionBatch.Props = keyof FabricProductionBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FabricProductionBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FabricProductionBatch';
  primaryKeyApiName: 'batchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FabricProductionBatch.ObjectSet;
    props: FabricProductionBatch.Props;
    linksType: FabricProductionBatch.Links;
    strictProps: FabricProductionBatch.StrictProps;
    requiredProps: 'batchId';
    apiName: 'FabricProductionBatch';
    description: 'A single production batch of nonwoven or felt fabric, tracked from raw fiber input through forming and bonding to final dispatch.';
    displayName: 'Fabric Production Batch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      measurements: $ObjectMetadata.Link<QualityMeasurement, true>;
      parentPhase: $ObjectMetadata.Link<PlantOperationPhase, false>;
      producedBatches: $ObjectMetadata.Link<ProductionLine, true>;
      sourceLots: $ObjectMetadata.Link<RawMaterialLot, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BondingMethod'
       */
      bondingMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FiberComposition'
       */
      fiberComposition: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FormingMethod'
       */
      formingMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductionTimestamp'
       */
      productionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetBasisWeightGsm'
       */
      targetBasisWeightGsm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetTensileStrengthKn'
       */
      targetTensileStrengthKn: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FabricProductionBatch';
    status: 'ACTIVE';
    titleProperty: 'batchId';
    type: 'object';
    visibility: undefined;
  };
}

export const FabricProductionBatch = {
  type: 'object',
  apiName: 'FabricProductionBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FabricProductionBatch',
  },
} satisfies FabricProductionBatch & { internalDoNotUseMetadata: { rid: string } } as FabricProductionBatch;
