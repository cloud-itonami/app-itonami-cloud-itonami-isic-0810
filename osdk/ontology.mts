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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0810 under ADR-2608130100 and ADR-0093.",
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

export const objQuarryExtractionIntake = defineObject({
  apiName: "QuarryExtractionIntake",
  displayName: "Extraction Intake Record",
  pluralDisplayName: "Extraction Intake Records",
  description: "A single extraction request or batch intake for raw stone material at a community quarry site, tracking volume, material grade, and scheduling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    intakeBatchCode: str(),
    materialGrade: str(),
    volumeCubicMeters: dbl(),
    scheduledExtractionDate: ts(),
    intakeStatus: str(),
    operatorBadgeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMineSafetyAssessment = defineObject({
  apiName: "MineSafetyAssessment",
  displayName: "Mine Safety Assessment",
  pluralDisplayName: "Mine Safety Assessments",
  description: "A per-jurisdiction regulatory assessment covering mine-safety compliance, explosives-blast-safety protocols, and geological risk factors for a quarry site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    blastSafetyRating: str(),
    geologicalRiskScore: int(),
    lastInspectionDate: ts(),
    complianceDeadline: ts(),
    assessmentValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStoneConsignment = defineObject({
  apiName: "StoneConsignment",
  displayName: "Stone Consignment Shipment",
  pluralDisplayName: "Stone Consignment Shipments",
  description: "A consignment shipment record tracking the transport and delivery of extracted stone material from quarry to local construction site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    consignmentTrackingCode: str(),
    destinationSiteId: str(),
    shippedVolumeCubicMeters: dbl(),
    royaltyAmount: dbl(),
    dispatchedAt: ts(),
    deliveredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQuarryRoboticsUnit = defineObject({
  apiName: "QuarryRoboticsUnit",
  displayName: "Quarry Robotics Unit",
  pluralDisplayName: "Quarry Robotics Units",
  description: "A robotic extraction or processing unit deployed at the quarry site, monitored by the Quarry Governor for autonomous operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitModel: str(),
    operationalStatus: str(),
    telemetryUptimeSeconds: int(),
    lastCalibrationDate: ts(),
    autonomousModeEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQuarryGovernorPolicy = defineObject({
  apiName: "QuarryGovernorPolicy",
  displayName: "Quarry Governor Policy",
  pluralDisplayName: "Quarry Governor Policys",
  description: "A governance policy enforced by the Quarry Governor to regulate extraction throughput, safety thresholds, and royalty distribution across the quarry operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    maxDailyExtractionVolume: dbl(),
    safetyThresholdScore: int(),
    royaltyDistributionRate: dbl(),
    policyEffectiveFrom: ts(),
    policyActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExtractionAuditLedgerEntry = defineObject({
  apiName: "ExtractionAuditLedgerEntry",
  displayName: "Extraction Audit Ledger Entry",
  pluralDisplayName: "Extraction Audit Ledger Entrys",
  description: "An immutable audit ledger entry recording a specific extraction event, ensuring transparency and traceability of all quarry operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerSequenceNumber: int(),
    eventHash: str(),
    recordedAt: ts(),
    actorIdentity: str(),
    eventCategory: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkQuarrySiteHasExtractionIntake = defineLink({
  apiName: "quarrySiteHasExtractionIntake",
  one: {
    object: objQuarryExtractionIntake,
    metadata: {
      apiName: "extractionIntakes",
      displayName: "extractionIntakes",
      pluralDisplayName: "extractionIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuarryRoboticsUnit,
    metadata: {
      apiName: "roboticsUnit",
      displayName: "roboticsUnit",
      pluralDisplayName: "roboticsUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExtractionIntakeRequiresSafetyAssessment = defineLink({
  apiName: "extractionIntakeRequiresSafetyAssessment",
  one: {
    object: objQuarryExtractionIntake,
    metadata: {
      apiName: "requiredAssessments",
      displayName: "requiredAssessments",
      pluralDisplayName: "requiredAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMineSafetyAssessment,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExtractionIntakeProducesConsignment = defineLink({
  apiName: "extractionIntakeProducesConsignment",
  one: {
    object: objQuarryExtractionIntake,
    metadata: {
      apiName: "producedConsignments",
      displayName: "producedConsignments",
      pluralDisplayName: "producedConsignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStoneConsignment,
    metadata: {
      apiName: "sourceIntake",
      displayName: "sourceIntake",
      pluralDisplayName: "sourceIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGovernsExtractionIntake = defineLink({
  apiName: "governorPolicyGovernsExtractionIntake",
  one: {
    object: objQuarryGovernorPolicy,
    metadata: {
      apiName: "governedIntakes",
      displayName: "governedIntakes",
      pluralDisplayName: "governedIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuarryExtractionIntake,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExtractionIntakeRecordedInAuditLedger = defineLink({
  apiName: "extractionIntakeRecordedInAuditLedger",
  one: {
    object: objQuarryExtractionIntake,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtractionAuditLedgerEntry,
    metadata: {
      apiName: "sourceIntake",
      displayName: "sourceIntake",
      pluralDisplayName: "sourceIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveExtractionIntake = defineCreateObjectAction({
  objectType: objQuarryExtractionIntake,
  apiName: "approve-extraction-intake",
  displayName: "Approve Extraction Intake",
  description: "Approves a pending extraction intake after verifying that a valid MineSafetyAssessment exists and the QuarryGovernorPolicy thresholds are met.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    intakeBatchCode: reqStr(),
    materialGrade: reqStr(),
    volumeCubicMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchStoneConsignment = defineCreateObjectAction({
  objectType: objStoneConsignment,
  apiName: "dispatch-stone-consignment",
  displayName: "Dispatch Stone Consignment",
  description: "Dispatches an approved stone consignment shipment, updating its status to in-transit and appending an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    consignmentTrackingCode: reqStr(),
    destinationSiteId: reqStr(),
    shippedVolumeCubicMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRoboticsUnit = defineCreateObjectAction({
  objectType: objQuarryRoboticsUnit,
  apiName: "activate-robotics-unit",
  displayName: "Activate Robotics Unit",
  description: "Activates a quarry robotics unit for autonomous extraction, verifying calibration currency and enabling telemetry monitoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitModel: reqStr(),
    operationalStatus: reqStr(),
    telemetryUptimeSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewMineSafetyAssessment = defineCreateObjectAction({
  objectType: objMineSafetyAssessment,
  apiName: "renew-mine-safety-assessment",
  displayName: "Renew Mine Safety Assessment",
  description: "Renews an expired or soon-to-expire mine safety assessment by scheduling a new inspection and updating the compliance deadline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    blastSafetyRating: reqStr(),
    geologicalRiskScore: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendGovernorPolicy = defineCreateObjectAction({
  objectType: objQuarryGovernorPolicy,
  apiName: "suspend-governor-policy",
  displayName: "Suspend Governor Policy",
  description: "Suspends an active quarry governor policy, halting automated extraction approvals until the policy is reactivated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    maxDailyExtractionVolume: reqDbl(),
    safetyThresholdScore: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objExtractionAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the extraction audit ledger, recording the event hash and actor identity for full traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerSequenceNumber: reqInt(),
    eventHash: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
