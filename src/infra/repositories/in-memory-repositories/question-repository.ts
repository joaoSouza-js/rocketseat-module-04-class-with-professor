import type { UniqueEntityId } from "@/core/entities/unique-entity-id";
import type {
    QuestionRepository
} from "@/domain/forum/application/repositories/question-repository";
import type { Question } from "@/domain/forum/enterprise/entities/question";
import type { SlugValueObject } from "@/domain/forum/enterprise/value-object/slug-value-object";

export class QuestionRepositoryInMemory implements QuestionRepository {
    update(question: Question): Promise<void> {
        this.questions = this.questions.map((currentQuestion) => {
            if (currentQuestion.id.equals(question.id)) {
                return question;
            }
            return question;
        })

        return Promise.resolve();
    }
    findById(questionId: UniqueEntityId): Promise<Question | null> {
        const question = this.questions.find(
            (question) => question.id.equals(questionId),
        );
        return Promise.resolve(question || null);
    }
    delete(questionId: UniqueEntityId): Promise<null> {
        this.questions = this.questions.filter(
            (question) => !question.id.equals(questionId),
        );

        return Promise.resolve(null);
    }

    private questions: Question[] = [];

    save(question: Question): Promise<void> {
        this.questions.push(question);
        return Promise.resolve();
    }

    findBySlug(slug: SlugValueObject): Promise<Question | null> {
        const question = this.questions.find((question) =>
            question.slug.equals(slug),
        );
        return Promise.resolve(question || null);
    }
}
