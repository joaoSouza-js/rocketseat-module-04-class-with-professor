import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { ResourceNotFoundError } from "@/domain/forum/application/error/resource-not-found-error";
import { UnauthorizedActionError } from "@/domain/forum/application/error/unauthorized-action-error";
import type { AnswerRepository } from "@/domain/forum/application/repositories/answer-repository";

interface Repositories {
    answerRepository: AnswerRepository;
}

interface DeleteAnswerUseCaseDeps {
    repositories: Repositories;
}

interface DeleteAnswerUseCaseRequest {
    answerId: string;
    authorId: string;
}

interface DeleteAnswerUseCaseResponse {
    answerId: string;
}

export class DeleteAnswerUseCase {
    answerRepository: AnswerRepository;

    constructor(deps: DeleteAnswerUseCaseDeps) {
        this.answerRepository = deps.repositories.answerRepository;
    }

    async execute(
        input: DeleteAnswerUseCaseRequest,
    ): Promise<DeleteAnswerUseCaseResponse> {
        const authorId = UniqueEntityId.fromString(input.authorId);
        const answerId = UniqueEntityId.fromString(input.answerId);

        const answer = await this.answerRepository.findById(answerId);

        if (answer === null) {
            throw new ResourceNotFoundError("Answer", answerId.toString());
        }

        if (answer.canBeDeletedByAuthor(authorId) === false) {
            throw new UnauthorizedActionError("Answer", answerId.toString());
        }

        await this.answerRepository.delete(answerId);

        return {
            answerId: answer.id.toString(),
        };
    }
}
