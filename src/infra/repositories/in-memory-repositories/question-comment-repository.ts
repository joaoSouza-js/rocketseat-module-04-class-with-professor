import type { UniqueEntityId } from "@/core/entities/unique-entity-id";
import type { QuestionCommentRepository } from "@/domain/forum/application/repositories/question-comment-repository";
import type { Question } from "@/domain/forum/enterprise/entities/question";
import type { QuestionComment } from "@/domain/forum/enterprise/entities/question-comment";

export class QuestionCommentRepositoryInMemory
    implements QuestionCommentRepository {
    findById(questionCommentId: UniqueEntityId): Promise<QuestionComment | null> {
        const questionComment = this.questionComments.find((questionComment) =>
            questionComment.id.equals(questionCommentId),
        );
        return Promise.resolve(questionComment || null);
    }
    questionComments: QuestionComment[] = [];

    findManyByQuestionId(Question: Question): Promise<QuestionComment[]> {
        const questionsComment = this.questionComments.filter((questionComment) => {
            return questionComment.questionId.equals(Question.id);
        });

        return Promise.resolve(questionsComment);
    }
    save(questionComment: QuestionComment): Promise<void> {
        this.questionComments.push(questionComment);
        return Promise.resolve();
    }
    delete(QuestionComment: QuestionComment): Promise<void> {
        const questionCommentIndex = this.questionComments.findIndex(
            (questionComment) => {
                return questionComment.id.equals(QuestionComment.id);
            },
        );

        this.questionComments.splice(questionCommentIndex, 1);
        return Promise.resolve();
    }
}
