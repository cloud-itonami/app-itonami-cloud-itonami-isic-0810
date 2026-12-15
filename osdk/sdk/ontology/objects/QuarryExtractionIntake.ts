import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { QuarryRoboticsUnit } from './QuarryRoboticsUnit.js';
import type { MineSafetyAssessment } from './MineSafetyAssessment.js';
import type { StoneConsignment } from './StoneConsignment.js';
import type { QuarryGovernorPolicy } from './QuarryGovernorPolicy.js';
import type { ExtractionAuditLedgerEntry } from './ExtractionAuditLedgerEntry.js';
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

export namespace QuarryExtractionIntake {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeBatchCode'
    | 'intakeStatus'
    | 'materialGrade'
    | 'operatorBadgeId'
    | 'scheduledExtractionDate'
    | 'updatedAt'
    | 'validationDigest'
    | 'volumeCubicMeters';

  export interface Links {
    readonly auditEntries: ExtractionAuditLedgerEntry.ObjectSet;
    readonly extractionIntakes: QuarryRoboticsUnit.ObjectSet;
    readonly governingPolicy: $SingleLinkAccessor<QuarryGovernorPolicy>;
    readonly producedConsignments: StoneConsignment.ObjectSet;
    readonly requiredAssessments: MineSafetyAssessment.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeBatchCode'
     */
    readonly intakeBatchCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeStatus'
     */
    readonly intakeStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialGrade'
     */
    readonly materialGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorBadgeId'
     */
    readonly operatorBadgeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledExtractionDate'
     */
    readonly scheduledExtractionDate: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VolumeCubicMeters'
     */
    readonly volumeCubicMeters: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<QuarryExtractionIntake, QuarryExtractionIntake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QuarryExtractionIntake.Props = keyof QuarryExtractionIntake.Props,
  > = $Osdk.Instance<QuarryExtractionIntake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QuarryExtractionIntake.Props = keyof QuarryExtractionIntake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface QuarryExtractionIntake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'QuarryExtractionIntake';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: QuarryExtractionIntake.ObjectSet;
    props: QuarryExtractionIntake.Props;
    linksType: QuarryExtractionIntake.Links;
    strictProps: QuarryExtractionIntake.StrictProps;
    requiredProps: 'entityId';
    apiName: 'QuarryExtractionIntake';
    description: 'A single extraction request or batch intake for raw stone material at a community quarry site, tracking volume, material grade, and scheduling.';
    displayName: 'Extraction Intake Record';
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
      auditEntries: $ObjectMetadata.Link<ExtractionAuditLedgerEntry, true>;
      extractionIntakes: $ObjectMetadata.Link<QuarryRoboticsUnit, true>;
      governingPolicy: $ObjectMetadata.Link<QuarryGovernorPolicy, false>;
      producedConsignments: $ObjectMetadata.Link<StoneConsignment, true>;
      requiredAssessments: $ObjectMetadata.Link<MineSafetyAssessment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeBatchCode'
       */
      intakeBatchCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeStatus'
       */
      intakeStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialGrade'
       */
      materialGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorBadgeId'
       */
      operatorBadgeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledExtractionDate'
       */
      scheduledExtractionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VolumeCubicMeters'
       */
      volumeCubicMeters: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.QuarryExtractionIntake';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const QuarryExtractionIntake = {
  type: 'object',
  apiName: 'QuarryExtractionIntake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.QuarryExtractionIntake',
  },
} satisfies QuarryExtractionIntake & { internalDoNotUseMetadata: { rid: string } } as QuarryExtractionIntake;
