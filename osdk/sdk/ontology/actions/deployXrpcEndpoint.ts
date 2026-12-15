import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployXrpcEndpoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundFunction: {
      displayName: 'BoundFunction';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublic: {
      displayName: 'IsPublic';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    requestCount: {
      displayName: 'RequestCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Publish or update an XRPC endpoint in the Cloudflare Worker adapter.
   */
  export interface Params {
    readonly boundFunction: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointPath: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublic: ActionParam.PrimitiveType<'boolean'>;

    readonly requestCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish or update an XRPC endpoint in the Cloudflare Worker adapter.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployXrpcEndpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployXrpcEndpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publish or update an XRPC endpoint in the Cloudflare Worker adapter.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} boundFunction
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointPath
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPublic
 * @param {ActionParam.PrimitiveType<"integer">} [requestCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployXrpcEndpoint extends ActionDefinition<deployXrpcEndpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployXrpcEndpoint';
    description: 'Publish or update an XRPC endpoint in the Cloudflare Worker adapter.';
    displayName: 'Deploy XRPC Endpoint';
    modifiedEntities: {
      XrpcEndpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: deployXrpcEndpoint.ParamsDefinition;
    rid: 'ri.action.deploy-xrpc-endpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-xrpc-endpoint';

    signatures: deployXrpcEndpoint.Signatures;
  };
  apiName: 'deployXrpcEndpoint';
  type: 'action';
  unsanitizedApiName: 'deploy-xrpc-endpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployXrpcEndpoint: deployXrpcEndpoint = {
  apiName: 'deployXrpcEndpoint',
  type: 'action',
  unsanitizedApiName: 'deploy-xrpc-endpoint',
  osdkMetadata: $osdkMetadata,
};
