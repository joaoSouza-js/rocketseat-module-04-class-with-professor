import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { ensureExists } from "@/core/guards/ensure-exist";
import type { Question } from "@/domain/forum/enterprise/entities/question";
import type { QuestionRepository } from "../../repositories/question-repository";

interface BestAnswerUseCaseRequest {
    questionId: string;
    answerId: string;
}

interface BestAnswerUseCaseResponse {
    question: Question
}


interface Repositories {
    questionRepository: QuestionRepository;
}


interface BestAnswerUseCaseDeps {
    repositories: Repositories;
}

export class BestAnswerUseCase {
    questionRepository: QuestionRepository;

    constructor(deps: BestAnswerUseCaseDeps) {
        this.questionRepository = deps.repositories.questionRepository;
    }

    async execute(input: BestAnswerUseCaseRequest): Promise<BestAnswerUseCaseResponse> {
        const questionId = UniqueEntityId.fromString(input.questionId);
        const answerId = UniqueEntityId.fromString(input.answerId);

        const questionOrNull = await this.questionRepository.findById(questionId);

        const question = ensureExists(questionOrNull, "Question", input.questionId);

        question.bestAnswerId = answerId;

        await this.questionRepository.update(question);

        return {
            question
        }
    }
}
