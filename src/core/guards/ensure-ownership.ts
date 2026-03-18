import { UnauthorizedActionError } from "@/domain/forum/application/error/unauthorized-action-error";
import type { UniqueEntityId } from "../entities/unique-entity-id";



export function ensureOwnership(
    ownerId: UniqueEntityId,
    actorId: UniqueEntityId,
    resourceName: string,
) {
    if (ownerId.equals(actorId) === false) {

        throw new UnauthorizedActionError(resourceName);
    }
}
