import type { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Attachment, type AttachmentProps } from "./attachment";

export interface QuestionAttachmentProps extends AttachmentProps {
    questionId: UniqueEntityId;
}

type createQuestionAttachmentProps = Pick<
    QuestionAttachmentProps,
    "questionId" | "title" | "link"
>;

export class QuestionAttachment extends Attachment<QuestionAttachmentProps> {

    static create(input: createQuestionAttachmentProps): QuestionAttachment {
        const { questionId, link, title } = input;

        return new QuestionAttachment({
            questionId,
            createdAt: new Date(),
            link: link,
            title: title,
        });
    }

    static rehydrate(input: QuestionAttachmentProps): QuestionAttachment {
        return new QuestionAttachment(input)
    }

    get questionId() { return this.props.questionId }
}
