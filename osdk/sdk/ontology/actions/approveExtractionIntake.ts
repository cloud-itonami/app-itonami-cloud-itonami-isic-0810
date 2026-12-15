import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveExtractionIntake {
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
    intakeBatchCode: {
      displayName: 'IntakeBatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeStatus: {
      displayName: 'IntakeStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    materialGrade: {
      displayName: 'MaterialGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorBadgeId: {
      displayName: 'OperatorBadgeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduledExtractionDate: {
      displayName: 'ScheduledExtractionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    volumeCubicMeters: {
      displayName: 'VolumeCubicMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Approves a pending extraction intake after verifying that a valid MineSafetyAssessment exists and the QuarryGovernorPolicy thresholds are met.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeBatchCode: ActionParam.PrimitiveType<'string'>;

    readonly intakeStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly materialGrade: ActionParam.PrimitiveType<'string'>;

    readonly operatorBadgeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledExtractionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volumeCubicMeters: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a pending extraction intake after verifying that a valid MineSafetyAssessment exists and the QuarryGovernorPolicy thresholds are met.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveExtractionIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveExtractionIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a pending extraction intake after verifying that a valid MineSafetyAssessment exists and the QuarryGovernorPolicy thresholds are met.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} intakeBatchCode
 * @param {ActionParam.PrimitiveType<"string">} [intakeStatus]
 * @param {ActionParam.PrimitiveType<"string">} materialGrade
 * @param {ActionParam.PrimitiveType<"string">} [operatorBadgeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledExtractionDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} volumeCubicMeters
 */
export interface approveExtractionIntake extends ActionDefinition<approveExtractionIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveExtractionIntake';
    description: 'Approves a pending extraction intake after verifying that a valid MineSafetyAssessment exists and the QuarryGovernorPolicy thresholds are met.';
    displayName: 'Approve Extraction Intake';
    modifiedEntities: {
      QuarryExtractionIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: approveExtractionIntake.ParamsDefinition;
    rid: 'ri.action.approve-extraction-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-extraction-intake';

    signatures: approveExtractionIntake.Signatures;
  };
  apiName: 'approveExtractionIntake';
  type: 'action';
  unsanitizedApiName: 'approve-extraction-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveExtractionIntake: approveExtractionIntake = {
  apiName: 'approveExtractionIntake',
  type: 'action',
  unsanitizedApiName: 'approve-extraction-intake',
  osdkMetadata: $osdkMetadata,
};
