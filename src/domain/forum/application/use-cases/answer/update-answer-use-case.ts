import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { ResourceNotFoundError } from "@/domain/forum/application/error/resource-not-found-error";
import { UnauthorizedActionError } from "@/domain/forum/application/error/unauthorized-action-error";
import type { AnswerRepository } from "@/domain/forum/application/repositories/answer-repository";

interface Repositories {
    answerRepository: AnswerRepository;
}

interface UpdateAnswerUseCaseDeps {
    repositories: Repositories;
}

interface UpdateAnswerUseCaseRequest {
    answerId: string;
    authorId: string;
    content: string;
}

interface UpdateAnswerUseCaseResponse {
    answerId: string;
}

export class UpdateAnswerUseCase {
    answerRepository: AnswerRepository;

    constructor(deps: UpdateAnswerUseCaseDeps) {
        this.answerRepository = deps.repositories.answerRepository;
    }

    async execute(
        input: UpdateAnswerUseCaseRequest,
    ): Promise<UpdateAnswerUseCaseResponse> {
        const authorId = UniqueEntityId.fromString(input.authorId);
        const answerId = UniqueEntityId.fromString(input.answerId);

        const answer = await this.answerRepository.findById(answerId);

        if (answer === null) {
            throw new ResourceNotFoundError("Answer", answerId.toString());
        }

        if (answer.canBeManagedByAuthor(authorId) === false) {
            throw new UnauthorizedActionError("Answer", answerId.toString());
        }

        answer.content = input.content;

        await this.answerRepository.update(answer);

        return {
            answerId: answer.id.toString(),
        };
    }
}
