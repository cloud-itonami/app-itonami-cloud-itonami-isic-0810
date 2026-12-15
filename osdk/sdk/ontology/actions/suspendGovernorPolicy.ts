import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace suspendGovernorPolicy {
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
    maxDailyExtractionVolume: {
      displayName: 'MaxDailyExtractionVolume';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    policyActive: {
      displayName: 'PolicyActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    policyEffectiveFrom: {
      displayName: 'PolicyEffectiveFrom';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    policyName: {
      displayName: 'PolicyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    royaltyDistributionRate: {
      displayName: 'RoyaltyDistributionRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    safetyThresholdScore: {
      displayName: 'SafetyThresholdScore';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Suspends an active quarry governor policy, halting automated extraction approvals until the policy is reactivated.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxDailyExtractionVolume: ActionParam.PrimitiveType<'double'>;

    readonly policyActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyEffectiveFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly royaltyDistributionRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly safetyThresholdScore: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Suspends an active quarry governor policy, halting automated extraction approvals until the policy is reactivated.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: suspendGovernorPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<suspendGovernorPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Suspends an active quarry governor policy, halting automated extraction approvals until the policy is reactivated.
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
 * @param {ActionParam.PrimitiveType<"double">} maxDailyExtractionVolume
 * @param {ActionParam.PrimitiveType<"boolean">} [policyActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [policyEffectiveFrom]
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"double">} [royaltyDistributionRate]
 * @param {ActionParam.PrimitiveType<"integer">} safetyThresholdScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface suspendGovernorPolicy extends ActionDefinition<suspendGovernorPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suspendGovernorPolicy';
    description: 'Suspends an active quarry governor policy, halting automated extraction approvals until the policy is reactivated.';
    displayName: 'Suspend Governor Policy';
    modifiedEntities: {
      QuarryGovernorPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: suspendGovernorPolicy.ParamsDefinition;
    rid: 'ri.action.suspend-governor-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'suspend-governor-policy';

    signatures: suspendGovernorPolicy.Signatures;
  };
  apiName: 'suspendGovernorPolicy';
  type: 'action';
  unsanitizedApiName: 'suspend-governor-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const suspendGovernorPolicy: suspendGovernorPolicy = {
  apiName: 'suspendGovernorPolicy',
  type: 'action',
  unsanitizedApiName: 'suspend-governor-policy',
  osdkMetadata: $osdkMetadata,
};
