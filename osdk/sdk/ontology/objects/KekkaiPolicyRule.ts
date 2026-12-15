import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TailnetNode } from './TailnetNode.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace KekkaiPolicyRule {
  export type PropertyKeys =
    | 'createdAt'
    | 'denyByDefault'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastEvaluatedAt'
    | 'organisationBoundary'
    | 'refusalReasonCode'
    | 'ruleName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evaluatedNodes: TailnetNode.ObjectSet;
    readonly producedEntries: AuditLedgerEntry.ObjectSet;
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
     *   display name: 'DenyByDefault'
     */
    readonly denyByDefault: $PropType['boolean'] | undefined;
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
     *   display name: 'LastEvaluatedAt'
     */
    readonly lastEvaluatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrganisationBoundary'
     */
    readonly organisationBoundary: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RefusalReasonCode'
     */
    readonly refusalReasonCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleName'
     */
    readonly ruleName: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KekkaiPolicyRule, KekkaiPolicyRule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KekkaiPolicyRule.Props = keyof KekkaiPolicyRule.Props,
  > = $Osdk.Instance<KekkaiPolicyRule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KekkaiPolicyRule.Props = keyof KekkaiPolicyRule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KekkaiPolicyRule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KekkaiPolicyRule';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KekkaiPolicyRule.ObjectSet;
    props: KekkaiPolicyRule.Props;
    linksType: KekkaiPolicyRule.Links;
    strictProps: KekkaiPolicyRule.StrictProps;
    requiredProps: 'entityId';
    apiName: 'KekkaiPolicyRule';
    description: 'A deny-by-default ACL rule evaluated by the kekkai.acl pure function, mirroring the same code the TailnetGovernor uses for admission decisions.';
    displayName: 'Kekkai Policy Rule';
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
      evaluatedNodes: $ObjectMetadata.Link<TailnetNode, true>;
      producedEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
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
       *   display name: 'DenyByDefault'
       */
      denyByDefault: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'LastEvaluatedAt'
       */
      lastEvaluatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrganisationBoundary'
       */
      organisationBoundary: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefusalReasonCode'
       */
      refusalReasonCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleName'
       */
      ruleName: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.KekkaiPolicyRule';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const KekkaiPolicyRule = {
  type: 'object',
  apiName: 'KekkaiPolicyRule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KekkaiPolicyRule',
  },
} satisfies KekkaiPolicyRule & { internalDoNotUseMetadata: { rid: string } } as KekkaiPolicyRule;
