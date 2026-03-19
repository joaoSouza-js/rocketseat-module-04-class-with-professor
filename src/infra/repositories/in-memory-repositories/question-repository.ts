import type { UniqueEntityId } from "@/core/entities/unique-entity-id";
import type { PaginationParams } from "@/core/repositories/pagination-params";
import type { CreteQuestionComment, QuestionRepository } from "@/domain/forum/application/repositories/question-repository";
import type { Comment } from "@/domain/forum/enterprise/entities/comment";
import type { Question } from "@/domain/forum/enterprise/entities/question";
import type { SlugValueObject } from "@/domain/forum/enterprise/value-object/slug-value-object";

export class QuestionRepositoryInMemory implements QuestionRepository {
    findManyComments(questionId: UniqueEntityId): Promise<Comment[]> {
        const question = this.questions.find((question) =>
            question.id.equals(questionId),
        );
        const questionComments = question ? question.getComments() : [];
        return Promise.resolve(questionComments);
    }
    addComment(props: CreteQuestionComment): Promise<null> {
        const { comment, questionId } = props;
        this.questions.map((question) => {
            if (question.id.equals(questionId) === true) {
                question.addComment(comment);
            }
            return question;
        });
        return Promise.resolve(null);
    }
    findLatest(props: PaginationParams): Promise<Question[]> {
        const { limit = 10, page = 1 } = props;

        const questionSortedByLastDate = this.questions.sort((a, b) => {
            return b.createdAt.getTime() - a.createdAt.getTime();
        });

        const questions = questionSortedByLastDate.slice(
            (page - 1) * limit,
            page * limit,
        );
        return Promise.resolve(questions);
    }

    update(question: Question): Promise<void> {
        this.questions = this.questions.map((currentQuestion) => {
            if (currentQuestion.id.equals(question.id)) {
                return question;
            }
            return question;
        });

        return Promise.resolve();
    }
    findById(questionId: UniqueEntityId): Promise<Question | null> {
        const question = this.questions.find((question) =>
            question.id.equals(questionId),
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

    save(question: Question): Promise<Question> {
        this.questions.push(question);
        return Promise.resolve(question);
    }

    findBySlug(slug: SlugValueObject): Promise<Question | null> {
        const question = this.questions.find((question) =>
            question.slug.equals(slug),
        );
        return Promise.resolve(question || null);
    }
}
