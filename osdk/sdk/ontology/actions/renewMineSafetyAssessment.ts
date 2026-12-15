import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewMineSafetyAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentValid: {
      displayName: 'AssessmentValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    blastSafetyRating: {
      displayName: 'BlastSafetyRating';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceDeadline: {
      displayName: 'ComplianceDeadline';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    geologicalRiskScore: {
      displayName: 'GeologicalRiskScore';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastInspectionDate: {
      displayName: 'LastInspectionDate';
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
  };

  /**
   * Renews an expired or soon-to-expire mine safety assessment by scheduling a new inspection and updating the compliance deadline.
   */
  export interface Params {
    readonly assessmentValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly blastSafetyRating: ActionParam.PrimitiveType<'string'>;

    readonly complianceDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geologicalRiskScore: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly lastInspectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Renews an expired or soon-to-expire mine safety assessment by scheduling a new inspection and updating the compliance deadline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewMineSafetyAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewMineSafetyAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Renews an expired or soon-to-expire mine safety assessment by scheduling a new inspection and updating the compliance deadline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [assessmentValid]
 * @param {ActionParam.PrimitiveType<"string">} blastSafetyRating
 * @param {ActionParam.PrimitiveType<"timestamp">} [complianceDeadline]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} geologicalRiskScore
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewMineSafetyAssessment extends ActionDefinition<renewMineSafetyAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewMineSafetyAssessment';
    description: 'Renews an expired or soon-to-expire mine safety assessment by scheduling a new inspection and updating the compliance deadline.';
    displayName: 'Renew Mine Safety Assessment';
    modifiedEntities: {
      MineSafetyAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: renewMineSafetyAssessment.ParamsDefinition;
    rid: 'ri.action.renew-mine-safety-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-mine-safety-assessment';

    signatures: renewMineSafetyAssessment.Signatures;
  };
  apiName: 'renewMineSafetyAssessment';
  type: 'action';
  unsanitizedApiName: 'renew-mine-safety-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewMineSafetyAssessment: renewMineSafetyAssessment = {
  apiName: 'renewMineSafetyAssessment',
  type: 'action',
  unsanitizedApiName: 'renew-mine-safety-assessment',
  osdkMetadata: $osdkMetadata,
};
