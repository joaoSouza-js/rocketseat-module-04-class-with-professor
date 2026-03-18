import { makeQuestion } from "test/factories/make-question";
import { beforeEach, describe, expect, it } from "vitest";
import { QuestionRepositoryInMemory } from "@/infra/repositories/in-memory-repositories/question-repository";
import { SlugValueObject } from "../../../enterprise/value-object/slug-value-object";
import { ResourceNotFoundError } from "../../error/resource-not-found-error";
import type { QuestionRepository } from "../../repositories/question-repository";
import { FindQuestionBySlugUseCase } from "./find-question-by-slug";

describe("find question by slug use case", () => {
    let sut: FindQuestionBySlugUseCase;
    let questionRepository: QuestionRepository;

    beforeEach(() => {
        questionRepository = new QuestionRepositoryInMemory();
        sut = new FindQuestionBySlugUseCase({
            repositories: {
                questionRepository: questionRepository,
            },
        });
    });

    it("should find a question by slug", async () => {
        const title = "Title question 1";
        const slug = SlugValueObject.create(title);

        const newQuestion = makeQuestion({
            title: title,
        });

        await questionRepository.save(newQuestion);

        const response = await sut.execute({
            slug: slug.value,
        });

        expect(response).toBeTruthy();
        expect(newQuestion.id.toString()).toEqual(response.question?.id.toString());
    });

    it("should throw a ResourceNotFoundError if question not found", async () => {
        await expect(
            sut.execute({
                slug: "slug",
            }),
        ).rejects.toBeInstanceOf(ResourceNotFoundError);
    });
});
