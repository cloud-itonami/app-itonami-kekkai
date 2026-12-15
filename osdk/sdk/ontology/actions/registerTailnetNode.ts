import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerTailnetNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    connectionState: {
      displayName: 'ConnectionState';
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
    isSelfHosted: {
      displayName: 'IsSelfHosted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSeenAt: {
      displayName: 'LastSeenAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    nodeName: {
      displayName: 'NodeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    noiseSessionActive: {
      displayName: 'NoiseSessionActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Registers a new node in the governed tailnet, establishing its MagicDNS name and initial connection state.
   */
  export interface Params {
    readonly connectionState: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSelfHosted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSeenAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly noiseSessionActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new node in the governed tailnet, establishing its MagicDNS name and initial connection state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerTailnetNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerTailnetNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new node in the governed tailnet, establishing its MagicDNS name and initial connection state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} connectionState
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSelfHosted]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastSeenAt
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"boolean">} [noiseSessionActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerTailnetNode extends ActionDefinition<registerTailnetNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerTailnetNode';
    description: 'Registers a new node in the governed tailnet, establishing its MagicDNS name and initial connection state.';
    displayName: 'Register Tailnet Node';
    modifiedEntities: {
      TailnetNode: {
        created: true;
        modified: false;
      };
    };
    parameters: registerTailnetNode.ParamsDefinition;
    rid: 'ri.action.register-tailnet-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-tailnet-node';

    signatures: registerTailnetNode.Signatures;
  };
  apiName: 'registerTailnetNode';
  type: 'action';
  unsanitizedApiName: 'register-tailnet-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerTailnetNode: registerTailnetNode = {
  apiName: 'registerTailnetNode',
  type: 'action',
  unsanitizedApiName: 'register-tailnet-node',
  osdkMetadata: $osdkMetadata,
};
