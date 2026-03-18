import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import type { QuestionRepository } from "@/domain/forum/application/repositories/question-repository";
import type { Question } from "@/domain/forum/enterprise/entities/question";
import { ResourceNotFoundError } from "../../error/resource-not-found-error";
import { UnauthorizedActionError } from "../../error/unauthorized-action-error";

interface Repositories {
    questionRepository: QuestionRepository;
}

interface UpdateQuestionUseCaseDeps {
    repositories: Repositories;
}

interface UpdateQuestionUseCaseRequest {
    title: string;
    content?: string;
    questionId: string;
    authorId: string;
}
interface UpdateQuestionUseCaseResponse {
    question: Question;
}





export class UpdateQuestionUseCase {
    questionRepository: QuestionRepository;

    constructor(deps: UpdateQuestionUseCaseDeps) {
        this.questionRepository = deps.repositories.questionRepository;
    }

    async execute(
        input: UpdateQuestionUseCaseRequest,
    ): Promise<UpdateQuestionUseCaseResponse> {
        const authorId = UniqueEntityId.fromString(input.authorId);
        const questionId = UniqueEntityId.fromString(input.questionId);
        const question = await this.questionRepository.findById(questionId);

        if (question === null) {
            throw new ResourceNotFoundError("Question", questionId.toString());
        }

        if (question.canBeManagedByAuthor(authorId) === false) {
            throw new UnauthorizedActionError("Question", questionId.toString());
        }

        question.updateTitle(input.title);
        question.updateContent(input.content);

        await this.questionRepository.update(question);

        return {
            question: question,
        };
    }
}


