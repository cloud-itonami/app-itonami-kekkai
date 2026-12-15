import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KekkaiPolicyRule } from './KekkaiPolicyRule.js';
import type { NetmapEnvelope } from './NetmapEnvelope.js';
import type { BlueprintPhase } from './BlueprintPhase.js';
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

export namespace TailnetNode {
  export type PropertyKeys =
    | 'connectionState'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSelfHosted'
    | 'lastSeenAt'
    | 'nodeName'
    | 'noiseSessionActive'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveringEnvelope: $SingleLinkAccessor<NetmapEnvelope>;
    readonly evaluatingRule: $SingleLinkAccessor<KekkaiPolicyRule>;
    readonly governingPhase: $SingleLinkAccessor<BlueprintPhase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConnectionState'
     */
    readonly connectionState: $PropType['string'] | undefined;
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
     *   display name: 'IsSelfHosted'
     */
    readonly isSelfHosted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSeenAt'
     */
    readonly lastSeenAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeName'
     */
    readonly nodeName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NoiseSessionActive'
     */
    readonly noiseSessionActive: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TailnetNode, TailnetNode.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TailnetNode.Props = keyof TailnetNode.Props,
  > = $Osdk.Instance<TailnetNode, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TailnetNode.Props = keyof TailnetNode.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TailnetNode extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TailnetNode';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TailnetNode.ObjectSet;
    props: TailnetNode.Props;
    linksType: TailnetNode.Links;
    strictProps: TailnetNode.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TailnetNode';
    description: 'A node in the kekkai mesh network, represented by its public identity and connection state within the governed tailnet.';
    displayName: 'Tailnet Node';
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
      coveringEnvelope: $ObjectMetadata.Link<NetmapEnvelope, false>;
      evaluatingRule: $ObjectMetadata.Link<KekkaiPolicyRule, false>;
      governingPhase: $ObjectMetadata.Link<BlueprintPhase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConnectionState'
       */
      connectionState: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsSelfHosted'
       */
      isSelfHosted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSeenAt'
       */
      lastSeenAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeName'
       */
      nodeName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NoiseSessionActive'
       */
      noiseSessionActive: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.TailnetNode';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TailnetNode = {
  type: 'object',
  apiName: 'TailnetNode',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TailnetNode',
  },
} satisfies TailnetNode & { internalDoNotUseMetadata: { rid: string } } as TailnetNode;
