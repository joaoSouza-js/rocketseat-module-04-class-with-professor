import type { Question } from "../../../enterprise/entities/question";
import { SlugValueObject } from "../../../enterprise/value-object/slug-value-object";
import { ResourceNotFoundError } from "../../error/resource-not-found-error";
import type { QuestionRepository } from "../../repositories/question-repository";

interface Repositories {
    questionRepository: QuestionRepository;
}

interface FindQuestionBySlugUseCaseDeps {
    repositories: Repositories;
}

interface FindQuestionBySlugUseCaseRequest {
    slug: string;
}
interface FindQuestionBySlugUseCaseResponse {
    question: Question
}
export class FindQuestionBySlugUseCase {
    questionRepository: QuestionRepository;

    constructor(deps: FindQuestionBySlugUseCaseDeps) {
        this.questionRepository = deps.repositories.questionRepository;
    }

    async execute(
        input: FindQuestionBySlugUseCaseRequest,
    ): Promise<FindQuestionBySlugUseCaseResponse> {
        const slug = SlugValueObject.fromString(input.slug);

        const question = await this.questionRepository.findBySlug(slug);

        if (!question) {
            throw new ResourceNotFoundError("Question", slug.value);
        }

        return {
            question: question,
        };
    }
}
