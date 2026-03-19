import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { ensureExists } from "@/core/guards/ensure-exist";
import type { Comment } from "@/domain/forum/enterprise/entities/comment";
import type { QuestionRepository } from "../../repositories/question-repository";

interface Repositories {
    questionRepository: QuestionRepository;
}

interface FindQuestionCommentsUseCaseDeps {
    repositories: Repositories;
}

interface FindQuestionCommentsUseCaseRequest {
    questionId: string;
}

interface FindQuestionCommentsUseCaseResponse {
    comments: Comment[];
}
export class FindQuestionCommentsUseCase {
    questionRepository: QuestionRepository;

    constructor(deps: FindQuestionCommentsUseCaseDeps) {
        this.questionRepository = deps.repositories.questionRepository;
    }

    async execute(
        input: FindQuestionCommentsUseCaseRequest,
    ): Promise<FindQuestionCommentsUseCaseResponse> {
        const questionId = UniqueEntityId.fromString(input.questionId);
        const question = await this.questionRepository.findById(questionId);
        ensureExists(question, "Question", input.questionId);
        const comments = await this.questionRepository.findManyComments(questionId);
        return {
            comments: comments,
        };
    }
}
