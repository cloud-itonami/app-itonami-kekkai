import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceBlueprintPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activatedAt: {
      displayName: 'ActivatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isCurrent: {
      displayName: 'IsCurrent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    phaseLabel: {
      displayName: 'PhaseLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseNumber: {
      displayName: 'PhaseNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Moves the blueprint to the next phase, marking the current phase as no longer active and activating the successor.
   */
  export interface Params {
    readonly activatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrent: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly phaseLabel: ActionParam.PrimitiveType<'string'>;

    readonly phaseNumber: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Moves the blueprint to the next phase, marking the current phase as no longer active and activating the successor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceBlueprintPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceBlueprintPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Moves the blueprint to the next phase, marking the current phase as no longer active and activating the successor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCurrent
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} phaseLabel
 * @param {ActionParam.PrimitiveType<"integer">} phaseNumber
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceBlueprintPhase extends ActionDefinition<advanceBlueprintPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceBlueprintPhase';
    description: 'Moves the blueprint to the next phase, marking the current phase as no longer active and activating the successor.';
    displayName: 'Advance Blueprint Phase';
    modifiedEntities: {
      BlueprintPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceBlueprintPhase.ParamsDefinition;
    rid: 'ri.action.advance-blueprint-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-blueprint-phase';

    signatures: advanceBlueprintPhase.Signatures;
  };
  apiName: 'advanceBlueprintPhase';
  type: 'action';
  unsanitizedApiName: 'advance-blueprint-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceBlueprintPhase: advanceBlueprintPhase = {
  apiName: 'advanceBlueprintPhase',
  type: 'action',
  unsanitizedApiName: 'advance-blueprint-phase',
  osdkMetadata: $osdkMetadata,
};
