import { makeQuestion } from "test/factories/make-question";
import { beforeEach, describe, expect, it } from "vitest";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { QuestionRepositoryInMemory } from "@/infra/repositories/in-memory-repositories/question-repository";
import { CreateQuestionCommentUseCase } from "./create-question-comments";

describe("create question comment use case", () => {
    let sut: CreateQuestionCommentUseCase;
    let questionRepository: QuestionRepositoryInMemory;

    beforeEach(() => {
        questionRepository = new QuestionRepositoryInMemory();

        sut = new CreateQuestionCommentUseCase({
            repositories: { questionRepository },
        });
    });

    it("should create a comment for a question", async () => {
        const question = makeQuestion();

        await questionRepository.save(question);

        const response = await sut.execute({
            questionId: question.id.toString(),
            authorId: question.authorId.toString(),
            content: "test comment",
        });

        expect(response.comments).toBeDefined();
        expect(response.comments.content).toBe("test comment");
        expect(response.comments.authorId).toEqual(question.authorId);
    });

    it("should persist the comment inside the repository", async () => {
        const question = makeQuestion();

        await questionRepository.save(question);

        const response = await sut.execute({
            questionId: question.id.toString(),
            authorId: question.authorId.toString(),
            content: "persisted comment",
        });

        const comments = await questionRepository.findManyComments(question.id);

        expect(comments).toHaveLength(1);
        expect(comments).toEqual(
            expect.arrayContaining([
                expect.objectContaining({
                    id: response.comments.id,
                    content: "persisted comment",
                }),
            ]),
        );
    });

    it("should not create a comment if question does not exist", async () => {
        const nonExistentQuestionId = UniqueEntityId.create();

        await expect(() =>
            sut.execute({
                questionId: nonExistentQuestionId.toString(),
                authorId: UniqueEntityId.create().toString(),
                content: "invalid",
            }),
        ).rejects.toThrow();
    });
});
