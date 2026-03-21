import type { UniqueEntityId } from "@/core/entities/unique-entity-id";
import type { Question } from "../../enterprise/entities/question";
import type { QuestionComment } from "../../enterprise/entities/question-comment";

export interface QuestionCommentRepository {
    findById(questionCommentId: UniqueEntityId): Promise<QuestionComment | null>;
    findManyByQuestionId(Question: Question): Promise<QuestionComment[]>;
    save(questionComment: QuestionComment): Promise<void>;
    delete(QuestionComment: QuestionComment): Promise<void>;
}
