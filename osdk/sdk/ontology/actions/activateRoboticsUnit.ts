import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateRoboticsUnit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    autonomousModeEnabled: {
      displayName: 'AutonomousModeEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastCalibrationDate: {
      displayName: 'LastCalibrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    telemetryUptimeSeconds: {
      displayName: 'TelemetryUptimeSeconds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    unitModel: {
      displayName: 'UnitModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Activates a quarry robotics unit for autonomous extraction, verifying calibration currency and enabling telemetry monitoring.
   */
  export interface Params {
    readonly autonomousModeEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastCalibrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationalStatus: ActionParam.PrimitiveType<'string'>;

    readonly telemetryUptimeSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly unitModel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a quarry robotics unit for autonomous extraction, verifying calibration currency and enabling telemetry monitoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateRoboticsUnit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateRoboticsUnit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a quarry robotics unit for autonomous extraction, verifying calibration currency and enabling telemetry monitoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [autonomousModeEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCalibrationDate]
 * @param {ActionParam.PrimitiveType<"string">} operationalStatus
 * @param {ActionParam.PrimitiveType<"integer">} telemetryUptimeSeconds
 * @param {ActionParam.PrimitiveType<"string">} unitModel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateRoboticsUnit extends ActionDefinition<activateRoboticsUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateRoboticsUnit';
    description: 'Activates a quarry robotics unit for autonomous extraction, verifying calibration currency and enabling telemetry monitoring.';
    displayName: 'Activate Robotics Unit';
    modifiedEntities: {
      QuarryRoboticsUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: activateRoboticsUnit.ParamsDefinition;
    rid: 'ri.action.activate-robotics-unit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-robotics-unit';

    signatures: activateRoboticsUnit.Signatures;
  };
  apiName: 'activateRoboticsUnit';
  type: 'action';
  unsanitizedApiName: 'activate-robotics-unit';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateRoboticsUnit: activateRoboticsUnit = {
  apiName: 'activateRoboticsUnit',
  type: 'action',
  unsanitizedApiName: 'activate-robotics-unit',
  osdkMetadata: $osdkMetadata,
};
