import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import type { AnswerRepository } from "@/domain/forum/application/repositories/answer-repository";
import { Answer } from "@/domain/forum/enterprise/entities/answer";

interface AnswerQuestionUseCaseRequest {
    questionId: string;
    instructorId: string;
    content: string;
}

interface Repositories {
    answerRepository: AnswerRepository;
}

interface AnswerQuestionUseCaseDeps {
    repositories: Repositories;
}

export class AnswerQuestionUseCase {
    answerRepository: AnswerRepository;

    constructor(deps: AnswerQuestionUseCaseDeps) {
        this.answerRepository = deps.repositories.answerRepository;
    }

    async execute(request: AnswerQuestionUseCaseRequest): Promise<Answer> {
        const questionId = UniqueEntityId.fromString(request.questionId);
        const instructorId = UniqueEntityId.fromString(request.instructorId);

        const answer = Answer.create({
            questionId: questionId,
            authorId: instructorId,
            content: request.content,
        });

        await this.answerRepository.save(answer);

        return answer;
    }
}
