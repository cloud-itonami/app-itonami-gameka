import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateKotobaFunction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    functionId: {
      displayName: 'FunctionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    functionName: {
      displayName: 'FunctionName';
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
    isPure: {
      displayName: 'IsPure';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    modulePath: {
      displayName: 'ModulePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    testCoverage: {
      displayName: 'TestCoverage';
      multiplicity: false;
      nullable: true;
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
   * Run the test suite against a Kotoba function and update testCoverage and isPure flags.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly functionId: ActionParam.PrimitiveType<'string'>;

    readonly functionName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPure?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly modulePath: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly testCoverage?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the test suite against a Kotoba function and update testCoverage and isPure flags.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateKotobaFunction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateKotobaFunction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the test suite against a Kotoba function and update testCoverage and isPure flags.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} functionId
 * @param {ActionParam.PrimitiveType<"string">} functionName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPure]
 * @param {ActionParam.PrimitiveType<"string">} modulePath
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [testCoverage]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateKotobaFunction extends ActionDefinition<validateKotobaFunction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateKotobaFunction';
    description: 'Run the test suite against a Kotoba function and update testCoverage and isPure flags.';
    displayName: 'Validate Kotoba Function';
    modifiedEntities: {
      KotobaFunction: {
        created: true;
        modified: false;
      };
    };
    parameters: validateKotobaFunction.ParamsDefinition;
    rid: 'ri.action.validate-kotoba-function';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-kotoba-function';

    signatures: validateKotobaFunction.Signatures;
  };
  apiName: 'validateKotobaFunction';
  type: 'action';
  unsanitizedApiName: 'validate-kotoba-function';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateKotobaFunction: validateKotobaFunction = {
  apiName: 'validateKotobaFunction',
  type: 'action',
  unsanitizedApiName: 'validate-kotoba-function',
  osdkMetadata: $osdkMetadata,
};
