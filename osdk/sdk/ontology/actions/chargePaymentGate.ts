import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace chargePaymentGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chargeCount: {
      displayName: 'ChargeCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    endpointPath: {
      displayName: 'EndpointPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    facilitatorAddress: {
      displayName: 'FacilitatorAddress';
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
    isFree: {
      displayName: 'IsFree';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastChargeAt: {
      displayName: 'LastChargeAt';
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
   * Processes an x402 payment charge through the gate, incrementing chargeCount and updating lastChargeAt.
   */
  export interface Params {
    readonly chargeCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointPath: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilitatorAddress: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFree: ActionParam.PrimitiveType<'boolean'>;

    readonly lastChargeAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Processes an x402 payment charge through the gate, incrementing chargeCount and updating lastChargeAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: chargePaymentGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<chargePaymentGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Processes an x402 payment charge through the gate, incrementing chargeCount and updating lastChargeAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [chargeCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointPath
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilitatorAddress
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isFree
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastChargeAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface chargePaymentGate extends ActionDefinition<chargePaymentGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'chargePaymentGate';
    description: 'Processes an x402 payment charge through the gate, incrementing chargeCount and updating lastChargeAt.';
    displayName: 'Charge Payment Gate';
    modifiedEntities: {
      PaymentGate: {
        created: true;
        modified: false;
      };
    };
    parameters: chargePaymentGate.ParamsDefinition;
    rid: 'ri.action.charge-payment-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'charge-payment-gate';

    signatures: chargePaymentGate.Signatures;
  };
  apiName: 'chargePaymentGate';
  type: 'action';
  unsanitizedApiName: 'charge-payment-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const chargePaymentGate: chargePaymentGate = {
  apiName: 'chargePaymentGate',
  type: 'action',
  unsanitizedApiName: 'charge-payment-gate',
  osdkMetadata: $osdkMetadata,
};
