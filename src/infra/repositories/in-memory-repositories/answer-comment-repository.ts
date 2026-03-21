import type { UniqueEntityId } from "@/core/entities/unique-entity-id";
import type { AnswerCommentRepository } from "@/domain/forum/application/repositories/answer-comment-repository";
import type { Answer } from "@/domain/forum/enterprise/entities/answer";
import type { AnswerComment } from "@/domain/forum/enterprise/entities/answer-comment";

export class AnswerCommentRepositoryInMemory
    implements AnswerCommentRepository {
    findById(questionCommentId: UniqueEntityId): Promise<AnswerComment | null> {
        const answerComment = this.answerComments.find((answerComment) => {
            return answerComment.id.equals(questionCommentId);
        });
        return Promise.resolve(answerComment || null);
    }
    answerComments: AnswerComment[] = [];

    findManyByAnswerId(Answer: Answer): Promise<AnswerComment[]> {
        const answersComment = this.answerComments.filter((answerComment) => {
            return answerComment.answerId.equals(Answer.id);
        });

        return Promise.resolve(answersComment);
    }
    save(answerComment: AnswerComment): Promise<void> {
        this.answerComments.push(answerComment);
        return Promise.resolve();
    }
    delete(AnswerComment: AnswerComment): Promise<void> {
        const answerCommentIndex = this.answerComments.findIndex(
            (answerComment) => {
                return answerComment.id.equals(AnswerComment.id);
            },
        );

        this.answerComments.splice(answerCommentIndex, 1);
        return Promise.resolve();
    }
}
