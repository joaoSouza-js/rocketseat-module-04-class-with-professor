import { Entity } from "@/core/entities/entity";
import type { UniqueEntityId } from "@/core/entities/unique-entity-id";

export interface CommentProps {
    content: string;
    authorId: UniqueEntityId;
    createdAt: Date;
    updatedAt?: Date;
}

interface CreateCommentProps {
    authorId: UniqueEntityId;
    content: string;
}

export class Comment extends Entity<CommentProps> {
    static create(input: CreateCommentProps): Comment {
        const now = new Date()

        return new Comment({
            createdAt: now,
            ...input
        })
    }

    static rehydrate(props: CommentProps): Comment {
        return new Comment(props)
    }


    get authorId() { return this.props.authorId }
    get content() { return this.props.content }

    set content(value: string) {
        this.content = value
    }
}
