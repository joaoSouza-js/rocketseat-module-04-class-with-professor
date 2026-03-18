import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import type { QuestionRepository } from "@/domain/forum/application/repositories/question-repository";
import { Question } from "@/domain/forum/enterprise/entities/question";

interface Repositories {
    questionRepository: QuestionRepository;
}

interface CreateQuestionUseCaseDeps {
    repositories: Repositories;
}

interface CreateQuestionUseCaseRequest {
    title: string;
    content: string;
    authorId: string;
}
interface CreateQuestionUseCaseResponse {
    question: Question;
}
export class CreateQuestionUseCase {
    questionRepository: QuestionRepository;

    constructor(deps: CreateQuestionUseCaseDeps) {
        this.questionRepository = deps.repositories.questionRepository;
    }

    async execute(
        input: CreateQuestionUseCaseRequest,
    ): Promise<CreateQuestionUseCaseResponse> {
        const newQuestion = Question.create({
            title: input.title,
            content: input.content,
            authorId: UniqueEntityId.fromString(input.authorId),
        });

        await this.questionRepository.save(newQuestion);

        return {
            question: newQuestion,
        };
    }
}
