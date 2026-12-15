export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0810" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-081-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityquarrystonesupply" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0810" as const;
export const ONTOLOGY_DISPLAY_NAME = "QuarryOps Stone Supply Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.5 0810 community quarrying and dimension-stone aggregate supply, covering extraction intake, mine-safety regulatory assessment, material consignment, and robotic quarry" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-quarry-stone-supply-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "QuarryExtractionIntake": "entityId",
  "MineSafetyAssessment": "entityId",
  "StoneConsignment": "entityId",
  "QuarryRoboticsUnit": "entityId",
  "QuarryGovernorPolicy": "entityId",
  "ExtractionAuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-extraction-intake": {
    "objectType": "QuarryExtractionIntake",
    "primaryKey": "entityId"
  },
  "dispatch-stone-consignment": {
    "objectType": "StoneConsignment",
    "primaryKey": "entityId"
  },
  "activate-robotics-unit": {
    "objectType": "QuarryRoboticsUnit",
    "primaryKey": "entityId"
  },
  "renew-mine-safety-assessment": {
    "objectType": "MineSafetyAssessment",
    "primaryKey": "entityId"
  },
  "suspend-governor-policy": {
    "objectType": "QuarryGovernorPolicy",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "ExtractionAuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
