import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { ResourceNotFoundError } from "../../error/resource-not-found-error";
import { UnauthorizedActionError } from "../../error/unauthorized-action-error";
import type { QuestionRepository } from "../../repositories/question-repository";

interface Repositories {
    questionRepository: QuestionRepository;
}

interface DeleteQuestionUseCaseDeps {
    repositories: Repositories;
}

interface DeleteQuestionUseCaseRequest {
    questionId: string;
    authorId: string;
}

interface DeleteQuestionUseCaseResponse {
    questionId: string;
}

export class DeleteQuestionUseCase {
    questionRepository: QuestionRepository;

    constructor(deps: DeleteQuestionUseCaseDeps) {
        this.questionRepository = deps.repositories.questionRepository;
    }

    async execute(
        input: DeleteQuestionUseCaseRequest,
    ): Promise<DeleteQuestionUseCaseResponse> {
        const authorId = UniqueEntityId.fromString(input.authorId);
        const questionId = UniqueEntityId.fromString(input.questionId);

        const question = await this.questionRepository.findById(questionId);

        if (question === null) {
            throw new ResourceNotFoundError("Question", questionId.toString());
        }

        if (question.canBeDeletedByAuthor(authorId) === false) {
            throw new UnauthorizedActionError("Question", questionId.toString());
        }

        await this.questionRepository.delete(questionId);

        return {
            questionId: question.id.toString(),
        };
    }
}
