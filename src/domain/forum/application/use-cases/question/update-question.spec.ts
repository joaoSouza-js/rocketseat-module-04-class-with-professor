
import { makeQuestion } from "test/factories/make-question";
import { beforeEach, describe, expect, it } from "vitest";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { QuestionRepositoryInMemory } from "@/infra/repositories/in-memory-repositories/question-repository";
import { ResourceNotFoundError } from "../../error/resource-not-found-error";
import { UnauthorizedActionError } from "../../error/unauthorized-action-error";
import type { QuestionRepository } from "../../repositories/question-repository";
import { UpdateQuestionUseCase } from "./update-question";

describe("update question use case", () => {
    let sut: UpdateQuestionUseCase;
    let questionRepository: QuestionRepository;

    beforeEach(() => {
        questionRepository = new QuestionRepositoryInMemory();
        sut = new UpdateQuestionUseCase({
            repositories: {
                questionRepository,
            },
        });
    });

    it("should update question title and content", async () => {
        const authorId = UniqueEntityId.create();

        const question = makeQuestion({
            authorId,
            title: "old title",
            content: "old content",
        });

        await questionRepository.save(question);

        const response = await sut.execute({
            authorId: authorId.toString(),
            questionId: question.id.toString(),
            title: "new title",
            content: "new content",
        });

        expect(response.question.title).toBe("new title");
        expect(response.question.content).toBe("new content");
    });

    it("should update only title when content is undefined", async () => {
        const authorId = UniqueEntityId.create();

        const question = makeQuestion({
            authorId,
            title: "old title",
            content: "old content",
        });

        await questionRepository.save(question);

        const response = await sut.execute({
            authorId: authorId.toString(),
            questionId: question.id.toString(),
            title: "new title",
        });

        expect(response.question.title).toBe("new title");
        expect(response.question.content).toBe("old content");
    });

    it("should throw when question not found", async () => {
        await expect(
            sut.execute({
                authorId: "author-1",
                questionId: "question-1",
                title: "new title",
            }),
        ).rejects.toBeInstanceOf(ResourceNotFoundError);
    });

    it("should not allow non-author to update question", async () => {
        const authorId = UniqueEntityId.create();
        const wrongAuthorId = UniqueEntityId.create();

        const question = makeQuestion({
            authorId,
        });

        await questionRepository.save(question);

        await expect(
            sut.execute({
                authorId: wrongAuthorId.toString(),
                questionId: question.id.toString(),
                title: "new title",
            }),
        ).rejects.toBeInstanceOf(UnauthorizedActionError);
    });
});
