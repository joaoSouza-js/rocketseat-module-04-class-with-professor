import { UniqueEntityId } from "./unique-entity-id";

export abstract class Entity<T> {
    private _id: UniqueEntityId
    protected props: T

    protected constructor(props: T, _id?: UniqueEntityId) {
        const id = _id ?? UniqueEntityId.create()
        this._id = id
        this.props = props
    }



    get id() { return this._id }

}