import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchStoneConsignment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consignmentTrackingCode: {
      displayName: 'ConsignmentTrackingCode';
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
    deliveredAt: {
      displayName: 'DeliveredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    destinationSiteId: {
      displayName: 'DestinationSiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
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
    royaltyAmount: {
      displayName: 'RoyaltyAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    shippedVolumeCubicMeters: {
      displayName: 'ShippedVolumeCubicMeters';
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
   * Dispatches an approved stone consignment shipment, updating its status to in-transit and appending an audit ledger entry.
   */
  export interface Params {
    readonly consignmentTrackingCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly destinationSiteId: ActionParam.PrimitiveType<'string'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly royaltyAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly shippedVolumeCubicMeters: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches an approved stone consignment shipment, updating its status to in-transit and appending an audit ledger entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchStoneConsignment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchStoneConsignment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches an approved stone consignment shipment, updating its status to in-transit and appending an audit ledger entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consignmentTrackingCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deliveredAt]
 * @param {ActionParam.PrimitiveType<"string">} destinationSiteId
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [royaltyAmount]
 * @param {ActionParam.PrimitiveType<"double">} shippedVolumeCubicMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchStoneConsignment extends ActionDefinition<dispatchStoneConsignment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchStoneConsignment';
    description: 'Dispatches an approved stone consignment shipment, updating its status to in-transit and appending an audit ledger entry.';
    displayName: 'Dispatch Stone Consignment';
    modifiedEntities: {
      StoneConsignment: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchStoneConsignment.ParamsDefinition;
    rid: 'ri.action.dispatch-stone-consignment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-stone-consignment';

    signatures: dispatchStoneConsignment.Signatures;
  };
  apiName: 'dispatchStoneConsignment';
  type: 'action';
  unsanitizedApiName: 'dispatch-stone-consignment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchStoneConsignment: dispatchStoneConsignment = {
  apiName: 'dispatchStoneConsignment',
  type: 'action',
  unsanitizedApiName: 'dispatch-stone-consignment',
  osdkMetadata: $osdkMetadata,
};
