import * as runtime from "@prisma/client/runtime/index-browser";
export const Decimal = runtime.Decimal;
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    User: 'User',
    MediaItem: 'MediaItem',
    ShelfEntry: 'ShelfEntry',
    Review: 'Review'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const UserScalarFieldEnum = {
    id: 'id',
    email: 'email',
    username: 'username',
    password: 'password',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const MediaItemScalarFieldEnum = {
    id: 'id',
    type: 'type',
    externalId: 'externalId',
    title: 'title',
    description: 'description',
    imageUrl: 'imageUrl',
    creator: 'creator',
    releaseDate: 'releaseDate',
    externalRating: 'externalRating',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const ShelfEntryScalarFieldEnum = {
    id: 'id',
    status: 'status',
    userId: 'userId',
    mediaItemId: 'mediaItemId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    completedAt: 'completedAt'
};
export const ReviewScalarFieldEnum = {
    id: 'id',
    movieTitle: 'movieTitle',
    score: 'score',
    body: 'body',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    userId: 'userId',
    mediaItemId: 'mediaItemId'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
//# sourceMappingURL=prismaNamespaceBrowser.js.map