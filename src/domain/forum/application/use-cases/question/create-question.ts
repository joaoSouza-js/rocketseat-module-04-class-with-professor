import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Question } from "../../../enterprise/entities/question";
import type { QuestionRepository } from "../../repositories/question-repository";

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
    question: Question
}
export class CreateQuestionUseCase {
    questionRepository: QuestionRepository;

    constructor(deps: CreateQuestionUseCaseDeps) {
        this.questionRepository = deps.repositories.questionRepository;
    }

    async execute(input: CreateQuestionUseCaseRequest): Promise<CreateQuestionUseCaseResponse> {
        const newQuestion = Question.create({
            title: input.title,
            content: input.content,
            authorId: UniqueEntityId.fromString(input.authorId),
        });

        await this.questionRepository.save(newQuestion);

        return {
            question: newQuestion
        }
    }
}
