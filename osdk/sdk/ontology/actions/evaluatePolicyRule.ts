import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluatePolicyRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    denyByDefault: {
      displayName: 'DenyByDefault';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    organisationBoundary: {
      displayName: 'OrganisationBoundary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    refusalReasonCode: {
      displayName: 'RefusalReasonCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleName: {
      displayName: 'RuleName';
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
   * Re-evaluates a kekkai.acl policy rule against the current tailnet state, updating lastEvaluatedAt and recording the outcome in the audit ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly denyByDefault?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly organisationBoundary: ActionParam.PrimitiveType<'string'>;

    readonly refusalReasonCode: ActionParam.PrimitiveType<'string'>;

    readonly ruleName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-evaluates a kekkai.acl policy rule against the current tailnet state, updating lastEvaluatedAt and recording the outcome in the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluatePolicyRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluatePolicyRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-evaluates a kekkai.acl policy rule against the current tailnet state, updating lastEvaluatedAt and recording the outcome in the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [denyByDefault]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} organisationBoundary
 * @param {ActionParam.PrimitiveType<"string">} refusalReasonCode
 * @param {ActionParam.PrimitiveType<"string">} ruleName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluatePolicyRule extends ActionDefinition<evaluatePolicyRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluatePolicyRule';
    description: 'Re-evaluates a kekkai.acl policy rule against the current tailnet state, updating lastEvaluatedAt and recording the outcome in the audit ledger.';
    displayName: 'Evaluate Policy Rule';
    modifiedEntities: {
      KekkaiPolicyRule: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluatePolicyRule.ParamsDefinition;
    rid: 'ri.action.evaluate-policy-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-policy-rule';

    signatures: evaluatePolicyRule.Signatures;
  };
  apiName: 'evaluatePolicyRule';
  type: 'action';
  unsanitizedApiName: 'evaluate-policy-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluatePolicyRule: evaluatePolicyRule = {
  apiName: 'evaluatePolicyRule',
  type: 'action',
  unsanitizedApiName: 'evaluate-policy-rule',
  osdkMetadata: $osdkMetadata,
};
