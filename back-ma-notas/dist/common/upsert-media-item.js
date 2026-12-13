export async function upsertMediaItemFromSnapshot(prisma, snapshot) {
    return prisma.mediaItem.upsert({
        where: {
            type_externalId: {
                type: snapshot.type,
                externalId: snapshot.externalId,
            },
        },
        create: {
            type: snapshot.type,
            externalId: snapshot.externalId,
            title: snapshot.title,
            description: snapshot.description ?? null,
            imageUrl: snapshot.imageUrl ?? null,
            creator: snapshot.creator ?? null,
            releaseDate: snapshot.releaseDate ?? null,
            externalRating: snapshot.externalRating ?? null,
        },
        update: {
            title: snapshot.title,
            description: snapshot.description ?? null,
            imageUrl: snapshot.imageUrl ?? null,
            creator: snapshot.creator ?? null,
            releaseDate: snapshot.releaseDate ?? null,
            externalRating: snapshot.externalRating ?? null,
        },
        select: {
            id: true,
            type: true,
            externalId: true,
            title: true,
            description: true,
            imageUrl: true,
            creator: true,
            releaseDate: true,
            externalRating: true,
        },
    });
}
//# sourceMappingURL=upsert-media-item.js.map