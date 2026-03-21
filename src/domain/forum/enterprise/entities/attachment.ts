import { Entity } from "@/core/entities/entity";

export interface AttachmentProps {
    title: string,
    link: string
    createdAt: Date
    updatedAt?: Date
}


export class Attachment<Props extends AttachmentProps> extends Entity<Props> {
    get title() { return this.props.title }
    get link() { return this.props.link }
    get createdAt() { return this.props.createdAt }
    get updatedAt() { return this.props.updatedAt }

    set title(value: string) {
        this.props.title = value
        this.touch
    }

    private touch() {
        this.props.updatedAt = new Date()
    }

    set link(value: string) {
        this.props.link = value
        this.touch
    }

}