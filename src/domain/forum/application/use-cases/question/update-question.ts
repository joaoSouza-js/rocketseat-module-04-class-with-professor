import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { ensureExists } from "@/core/guards/ensure-exist";
import { ensureOwnership } from "@/core/guards/ensure-ownership";
import type { QuestionRepository } from "@/domain/forum/application/repositories/question-repository";
import type { Question } from "@/domain/forum/enterprise/entities/question";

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
        const questionOrNull = await this.questionRepository.findById(questionId);

        const question = ensureExists(
            questionOrNull,
            "Question",
            questionId.toString(),
        );

        ensureOwnership(question.authorId, authorId, "Question");

        question.updateTitle(input.title);
        question.updateContent(input.content);

        await this.questionRepository.update(question);

        return {
            question: question,
        };
    }
}
