import type { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Attachment, type AttachmentProps } from "./attachment";

export interface AnswerAttachmentProps extends AttachmentProps {
    answerId: UniqueEntityId;
}

type createAnswerAttachmentProps = Pick<
    AnswerAttachmentProps,
    "answerId" | "title" | "link"
>;

export class AnswerAttachment extends Attachment<AnswerAttachmentProps> {

    static create(input: createAnswerAttachmentProps): AnswerAttachment {
        const { answerId, link, title } = input;

        return new AnswerAttachment({
            answerId,
            createdAt: new Date(),
            link: link,
            title: title,
        });
    }

    static rehydrate(input: AnswerAttachmentProps): AnswerAttachment {
        return new AnswerAttachment(input)
    }

    get answerId() { return this.props.answerId }
}
