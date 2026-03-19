import { makeComment } from "test/factories/make-comment";
import { makeQuestion } from "test/factories/make-question";
import { beforeEach, describe, expect, it } from "vitest";
import { QuestionRepositoryInMemory } from "@/infra/repositories/in-memory-repositories/question-repository";
import type { QuestionRepository } from "../../repositories/question-repository";
import { FindQuestionCommentsUseCase } from "./find-question-comments";

describe("find question comments use case", () => {
    let sut: FindQuestionCommentsUseCase;
    let questionRepository: QuestionRepository;

    beforeEach(() => {
        questionRepository = new QuestionRepositoryInMemory();
        sut = new FindQuestionCommentsUseCase({
            repositories: { questionRepository },
        });
    });

    it("should find last questions", async () => {
        const question = makeQuestion();
        await questionRepository.save(question);
        const comment = makeComment({ authorId: question.authorId });
        await questionRepository.addComment({
            comment: comment,
            questionId: question.id,
        });

        const response = await sut.execute({
            questionId: question.id.toString(),
        });

        expect(response.comments).toHaveLength(1)
        expect(response.comments).toEqual(expect.arrayContaining([expect.objectContaining({
            id: comment.id
        })]))
    });

    it("should not find a comment related to question id", async () => {
        const question = makeQuestion();
        const secondQuestion = makeQuestion()
        await Promise.all([questionRepository.save(question), questionRepository.save(secondQuestion)])

        const comment = makeComment({ authorId: question.authorId });
        await questionRepository.addComment({
            comment: comment,
            questionId: question.id,
        });

        const response = await sut.execute({
            questionId: secondQuestion.id.toString(),
        });

        expect(response.comments).not.toHaveLength(1)

    })
});
