import { ApplicationError } from "./application-error";

export class UnauthorizedActionError extends ApplicationError {
    public readonly statusCode = 409

    constructor(resourceName: string, resourceId?: string) {
        super(`${resourceName} ${resourceId} not found`)
        this.name = "UnauthorizedActionError"
    }
}