import { faker } from "@faker-js/faker";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
    Comment,
    type CommentProps,
} from "@/domain/forum/enterprise/entities/comment";

type MakeCommentProps = Partial<Omit<CommentProps, "createdAt">>;

export function makeComment(overwrite?: MakeCommentProps): Comment {
    const authorId = UniqueEntityId.create();
    const content = faker.word.words();

    const comment = Comment.create({
        authorId,
        content,
        ...overwrite,
    });

    return comment;
}
