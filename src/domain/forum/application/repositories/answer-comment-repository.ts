import type { UniqueEntityId } from "@/core/entities/unique-entity-id";
import type { Answer } from "../../enterprise/entities/answer";
import type { AnswerComment } from "../../enterprise/entities/answer-comment";

export interface AnswerCommentRepository {
    findById(questionCommentId: UniqueEntityId): Promise<AnswerComment | null>;
    findManyByAnswerId(Answer: Answer): Promise<AnswerComment[]>;
    save(answerComment: AnswerComment): Promise<void>;
    delete(AnswerComment: AnswerComment): Promise<void>;
}
