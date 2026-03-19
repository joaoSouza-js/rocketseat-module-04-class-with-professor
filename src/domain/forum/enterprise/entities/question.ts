import { Entity } from "@/core/entities/entity";
import type { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { SlugValueObject } from "@/domain/forum/enterprise/value-object/slug-value-object";
import type { Comment } from "./comment";

export interface QuestionProps {
    slug: SlugValueObject;
    title: string;
    content: string;
    authorId: UniqueEntityId;
    bestAnswerId?: UniqueEntityId;
    createdAt: Date;
    updatedAt?: Date;
    comments: Comment[];
}

interface CreateQuestion {
    title: string;
    content: string;
    authorId: UniqueEntityId;
    updatedAt?: Date;
}

export class Question extends Entity<QuestionProps> {
    static create(input: CreateQuestion) {
        const slug = SlugValueObject.create(input.title);
        const createdAt = new Date();
        return new Question({
            ...input,
            slug: slug,
            createdAt,
            comments: [],
        });
    }

    static rehydrate(input: QuestionProps, _id?: UniqueEntityId) {
        return new Question(input, _id);
    }

    public canBeManagedByAuthor(authorId: UniqueEntityId): boolean {
        return this.authorId.equals(authorId);
    }

    public updateTitle(title?: string) {
        if (title === undefined) return;
        this.title = title;
        this.touch();
    }

    public updateContent(content?: string) {
        if (content === undefined) return;
        this.content = content;
        this.touch();
    }

    getComments(): Comment[] {
        return this.props.comments
    }

    addComment(comment: Comment) {
        this.props.comments.push(comment);
        this.touch();
    }

    private touch() {
        this.props.updatedAt = new Date();
    }

    get title() {
        return this.props.title;
    }

    get slug() {
        return this.props.slug;
    }

    get content() {
        return this.props.content;
    }

    get authorId() {
        return this.props.authorId;
    }

    get createdAt() {
        return this.props.createdAt;
    }

    get isNew() {
        const threeDaysAgo = new Date();
        threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
        return this.props.createdAt > threeDaysAgo;
    }

    get excerpt() {
        return this.content.substring(0, 120).trimEnd().concat("...");
    }

    get bestAnswerId(): UniqueEntityId | undefined {
        return this.props.bestAnswerId
    }

    set title(title: string | undefined) {
        if (!title) return;
        this.props.title = title;
        this.props.slug = SlugValueObject.create(title);
        this.touch();
    }

    set bestAnswerId(bestAnswerId: UniqueEntityId) {
        this.props.bestAnswerId = bestAnswerId;

        this.touch();
    }

    set content(content: string) {
        this.props.content = content;
        this.touch();
    }
}
