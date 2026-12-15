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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1399 under ADR-2608130100 and ADR-0093.",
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

export const objFabricProductionBatch = defineObject({
  apiName: "FabricProductionBatch",
  displayName: "Fabric Production Batch",
  pluralDisplayName: "Fabric Production Batchs",
  description: "A single production batch of nonwoven or felt fabric, tracked from raw fiber input through forming and bonding to final dispatch.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    formingMethod: str(),
    bondingMethod: str(),
    fiberComposition: str(),
    targetBasisWeightGsm: dbl(),
    targetTensileStrengthKn: dbl(),
    productionTimestamp: ts(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityMeasurement = defineObject({
  apiName: "QualityMeasurement",
  displayName: "Quality Measurement",
  pluralDisplayName: "Quality Measurements",
  description: "A single quality-control measurement (tensile-strength or basis-weight) recorded against a production batch.",
  primaryKeyPropertyApiName: "measurementId",
  titlePropertyApiName: "measurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    measurementId: str(),
    testType: str(),
    measuredValue: dbl(),
    toleranceBand: dbl(),
    passFlag: bool(),
    measuredAt: ts(),
    operatorId: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionLine = defineObject({
  apiName: "ProductionLine",
  displayName: "Production Line",
  pluralDisplayName: "Production Lines",
  description: "A physical forming-and-bonding line (needle-punched, spunbond, or meltblown) within the plant.",
  primaryKeyPropertyApiName: "lineId",
  titlePropertyApiName: "lineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lineId: str(),
    lineName: str(),
    formingCapability: str(),
    maxThroughputKgh: dbl(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRawMaterialLot = defineObject({
  apiName: "RawMaterialLot",
  displayName: "Raw Material Lot",
  pluralDisplayName: "Raw Material Lots",
  description: "A lot of raw fiber or polymer input received and tracked for traceability into production batches.",
  primaryKeyPropertyApiName: "lotId",
  titlePropertyApiName: "lotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lotId: str(),
    materialType: str(),
    supplierName: str(),
    quantityKg: dbl(),
    receivedAt: ts(),
    traceabilityCode: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantOperationPhase = defineObject({
  apiName: "PlantOperationPhase",
  displayName: "Plant Operation Phase",
  pluralDisplayName: "Plant Operation Phases",
  description: "A discrete phase in the plant operations workflow, coordinated by the NonwovenAdvisor and governed by the Governor StateGraph.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    state: str(),
    startedAt: ts(),
    completedAt: ts(),
    governorDecision: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit record capturing a state transition or decision made by the Governor or Advisor.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actorId: str(),
    actionDescription: str(),
    recordedAt: ts(),
    ledgerHash: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchProducedOnLine = defineLink({
  apiName: "batchProducedOnLine",
  one: {
    object: objFabricProductionBatch,
    metadata: {
      apiName: "producedBatches",
      displayName: "producedBatches",
      pluralDisplayName: "producedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionLine,
    metadata: {
      apiName: "productionLines",
      displayName: "productionLines",
      pluralDisplayName: "productionLines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasMeasurement = defineLink({
  apiName: "batchHasMeasurement",
  one: {
    object: objFabricProductionBatch,
    metadata: {
      apiName: "measurements",
      displayName: "measurements",
      pluralDisplayName: "measurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityMeasurement,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchConsumesLot = defineLink({
  apiName: "batchConsumesLot",
  one: {
    object: objFabricProductionBatch,
    metadata: {
      apiName: "sourceLots",
      displayName: "sourceLots",
      pluralDisplayName: "sourceLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRawMaterialLot,
    metadata: {
      apiName: "consumedByBatches",
      displayName: "consumedByBatches",
      pluralDisplayName: "consumedByBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkPhaseCoversBatch = defineLink({
  apiName: "phaseCoversBatch",
  one: {
    object: objPlantOperationPhase,
    metadata: {
      apiName: "coveredBatches",
      displayName: "coveredBatches",
      pluralDisplayName: "coveredBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabricProductionBatch,
    metadata: {
      apiName: "parentPhase",
      displayName: "parentPhase",
      pluralDisplayName: "parentPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkPhaseRecordedInLedger = defineLink({
  apiName: "phaseRecordedInLedger",
  one: {
    object: objPlantOperationPhase,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourcePhase",
      displayName: "sourcePhase",
      pluralDisplayName: "sourcePhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionInitiateProductionBatch = defineCreateObjectAction({
  objectType: objFabricProductionBatch,
  apiName: "initiate-production-batch",
  displayName: "Initiate Production Batch",
  description: "Creates a new production batch with target quality parameters and assigns it to a production line.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    formingMethod: reqStr(),
    bondingMethod: reqStr(),
    fiberComposition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQualityMeasurement = defineCreateObjectAction({
  objectType: objQualityMeasurement,
  apiName: "record-quality-measurement",
  displayName: "Record Quality Measurement",
  description: "Records a tensile-strength or basis-weight measurement against a batch and evaluates pass/fail.",
  status: "active",
  parameterConfiguration: {
    measurementId: reqStr(),
    testType: reqStr(),
    measuredValue: reqDbl(),
    toleranceBand: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceOperationPhase = defineCreateObjectAction({
  objectType: objPlantOperationPhase,
  apiName: "advance-operation-phase",
  displayName: "Advance Operation Phase",
  description: "Transitions a plant operation phase to the next state, subject to Governor approval.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    state: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterRawMaterialLot = defineCreateObjectAction({
  objectType: objRawMaterialLot,
  apiName: "register-raw-material-lot",
  displayName: "Register Raw Material Lot",
  description: "Registers a new raw material lot with supplier and traceability information.",
  status: "active",
  parameterConfiguration: {
    lotId: reqStr(),
    materialType: reqStr(),
    supplierName: reqStr(),
    quantityKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends a new immutable entry to the audit ledger recording a state transition or decision.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actorId: reqStr(),
    actionDescription: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
