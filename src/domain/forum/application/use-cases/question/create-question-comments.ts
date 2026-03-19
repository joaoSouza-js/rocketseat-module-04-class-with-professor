import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { ensureExists } from "@/core/guards/ensure-exist";
import { Comment } from "@/domain/forum/enterprise/entities/comment";
import type { QuestionRepository } from "../../repositories/question-repository";

interface Repositories {
    questionRepository: QuestionRepository;
}

interface CreateQuestionCommentUseCaseDeps {
    repositories: Repositories;
}

interface CreateQuestionCommentUseCaseRequest {
    questionId: string;
    authorId: string,
    content: string
}

interface CreateQuestionCommentUseCaseResponse {
    comments: Comment
}
export class CreateQuestionCommentUseCase {
    questionRepository: QuestionRepository;

    constructor(deps: CreateQuestionCommentUseCaseDeps) {
        this.questionRepository = deps.repositories.questionRepository;
    }

    async execute(
        input: CreateQuestionCommentUseCaseRequest,
    ): Promise<CreateQuestionCommentUseCaseResponse> {
        const questionId = UniqueEntityId.fromString(input.questionId);
        const authorId = UniqueEntityId.fromString(input.authorId);

        const question = await this.questionRepository.findById(questionId);
        ensureExists(question, "Question", input.questionId);

        const comment = Comment.create({ content: input.content, authorId: authorId })
        await this.questionRepository.addComment({ comment, questionId });
        return {
            comments: comment,
        };
    }
}
