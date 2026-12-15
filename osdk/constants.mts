export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1399" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-139-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nonwoventechnicaltextilesplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1399" as const;
export const ONTOLOGY_DISPLAY_NAME = "Nonwoven & Technical Textiles Plant Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 1399 (Manufacture of other textiles n.e.c.) covering nonwoven/felt fabric production lines, quality-control measurements, batch tracking, and plant operations coordination." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nonwoven-technical-textiles-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FabricProductionBatch": "batchId",
  "QualityMeasurement": "measurementId",
  "ProductionLine": "lineId",
  "RawMaterialLot": "lotId",
  "PlantOperationPhase": "phaseId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-production-batch": {
    "objectType": "FabricProductionBatch",
    "primaryKey": "batchId"
  },
  "record-quality-measurement": {
    "objectType": "QualityMeasurement",
    "primaryKey": "measurementId"
  },
  "advance-operation-phase": {
    "objectType": "PlantOperationPhase",
    "primaryKey": "phaseId"
  },
  "register-raw-material-lot": {
    "objectType": "RawMaterialLot",
    "primaryKey": "lotId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
