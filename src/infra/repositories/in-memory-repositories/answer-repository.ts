import type { UniqueEntityId } from "@/core/entities/unique-entity-id";
import type { AnswerRepository } from "@/domain/forum/application/repositories/answer-repository";
import type { Answer } from "@/domain/forum/enterprise/entities/answer";

export class AnswerRepositoryInMemory implements AnswerRepository {
    delete(answerId: UniqueEntityId): Promise<null> {
        this.answers.filter((answer) => !answer.id.equals(answerId));
        return Promise.resolve(null);
    }
    findById(answerId: UniqueEntityId): Promise<Answer | null> {
        const answer = this.answers.find((answer) => answer.id.equals(answerId));
        return Promise.resolve(answer || null);
    }
    private answers: Answer[] = [];

    save(answer: Answer): Promise<void> {
        this.answers.push(answer);
        return Promise.resolve();
    }
}
