type UserRow = {
  id: number;
  email: string;
  username: string;
  password: string;
};

type MediaItemRow = {
  id: number;
  type: string;
  externalId: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  creator: string | null;
  releaseDate: string | null;
  externalRating: number | null;
};

type ReviewRow = {
  id: number;
  score: number;
  body: string;
  userId: number;
  mediaItemId: number;
  createdAt: Date;
  updatedAt: Date;
};

type ShelfRow = {
  id: number;
  status: string;
  userId: number;
  mediaItemId: number;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

function uniqueViolation(): never {
  const error = new Error('Unique constraint failed') as Error & { code: string };
  error.code = 'P2002';
  throw error;
}

function pick<T extends object>(row: T, select?: Record<string, boolean>) {
  if (!select) {
    return { ...row };
  }

  const result: Record<string, unknown> = {};
  for (const key of Object.keys(select)) {
    if (select[key]) {
      result[key] = row[key as keyof T];
    }
  }
  return result;
}

const mediaItemPublic = (item: MediaItemRow) => ({
  id: item.id,
  type: item.type,
  externalId: item.externalId,
  title: item.title,
  description: item.description,
  imageUrl: item.imageUrl,
  creator: item.creator,
  releaseDate: item.releaseDate,
  externalRating: item.externalRating,
});

export function createInMemoryPrisma() {
  let userSeq = 1;
  let mediaSeq = 1;
  let reviewSeq = 1;
  let shelfSeq = 1;

  const users: UserRow[] = [];
  const mediaItems: MediaItemRow[] = [];
  const reviews: ReviewRow[] = [];
  const shelves: ShelfRow[] = [];

  const withReviewRelations = (review: ReviewRow) => {
    const user = users.find((row) => row.id === review.userId);
    const mediaItem = mediaItems.find((row) => row.id === review.mediaItemId);
    if (!user || !mediaItem) {
      throw new Error('Inconsistent review relations');
    }

    return {
      ...review,
      user: { id: user.id, username: user.username },
      mediaItem: mediaItemPublic(mediaItem),
    };
  };

  const withShelfRelations = (entry: ShelfRow) => {
    const mediaItem = mediaItems.find((row) => row.id === entry.mediaItemId);
    if (!mediaItem) {
      throw new Error('Inconsistent shelf relations');
    }

    return {
      ...entry,
      mediaItem: mediaItemPublic(mediaItem),
    };
  };

  return {
    user: {
      async findUnique(args: {
        where: { email?: string; username?: string; id?: number };
        select?: Record<string, boolean>;
      }) {
        const row = users.find((user) => {
          if (args.where.email) return user.email === args.where.email;
          if (args.where.username) return user.username === args.where.username;
          return user.id === args.where.id;
        });
        return row ? pick(row, args.select) : null;
      },
      async findFirst(args: {
        where: {
          OR?: Array<{ email?: string; username?: string }>;
          email?: string;
          username?: string;
          id?: number;
        };
        select?: Record<string, boolean>;
      }) {
        const row = users.find((user) => {
          if (args.where.OR?.length) {
            return args.where.OR.some(
              (clause) =>
                (clause.email !== undefined && user.email === clause.email) ||
                (clause.username !== undefined &&
                  user.username === clause.username),
            );
          }
          if (args.where.email) return user.email === args.where.email;
          if (args.where.username) return user.username === args.where.username;
          if (args.where.id !== undefined) return user.id === args.where.id;
          return false;
        });
        return row ? pick(row, args.select) : null;
      },
      async create(args: {
        data: { email: string; username: string; password: string };
        select?: Record<string, boolean>;
      }) {
        if (
          users.some(
            (user) =>
              user.username === args.data.username ||
              user.email === args.data.email,
          )
        ) {
          uniqueViolation();
        }
        const row: UserRow = {
          id: userSeq++,
          email: args.data.email,
          username: args.data.username,
          password: args.data.password,
        };
        users.push(row);
        return pick(row, args.select);
      },
      async deleteMany() {
        users.length = 0;
        return { count: 0 };
      },
    },
    mediaItem: {
      async findUnique(args: {
        where: { type_externalId?: { type: string; externalId: string }; id?: number };
        select?: Record<string, boolean>;
      }) {
        const row = mediaItems.find((item) => {
          if (args.where.type_externalId) {
            return (
              item.type === args.where.type_externalId.type &&
              item.externalId === args.where.type_externalId.externalId
            );
          }
          return item.id === args.where.id;
        });
        return row ? pick(row, args.select) : null;
      },
      async upsert(args: {
        where: { type_externalId: { type: string; externalId: string } };
        create: Omit<MediaItemRow, 'id'>;
        update: Partial<Omit<MediaItemRow, 'id' | 'type' | 'externalId'>>;
        select?: Record<string, boolean>;
      }) {
        const existing = mediaItems.find(
          (item) =>
            item.type === args.where.type_externalId.type &&
            item.externalId === args.where.type_externalId.externalId,
        );

        if (!existing) {
          const created: MediaItemRow = { id: mediaSeq++, ...args.create };
          mediaItems.push(created);
          return pick(created, args.select);
        }

        Object.assign(existing, args.update);
        return pick(existing, args.select);
      },
      async deleteMany() {
        mediaItems.length = 0;
        return { count: 0 };
      },
    },
    review: {
      async findUnique(args: {
        where: { userId_mediaItemId?: { userId: number; mediaItemId: number }; id?: number };
        select?: Record<string, boolean>;
        include?: unknown;
      }) {
        const row = reviews.find((review) => {
          if (args.where.userId_mediaItemId) {
            return (
              review.userId === args.where.userId_mediaItemId.userId &&
              review.mediaItemId === args.where.userId_mediaItemId.mediaItemId
            );
          }
          return review.id === args.where.id;
        });
        if (!row) {
          return null;
        }
        if (args.include) {
          return withReviewRelations(row);
        }
        return pick(row, args.select);
      },
      async findUniqueOrThrow(args: { where: { id: number }; include?: unknown }) {
        const row = reviews.find((review) => review.id === args.where.id);
        if (!row) {
          throw new Error('Review not found');
        }
        return args.include ? withReviewRelations(row) : row;
      },
      async create(args: {
        data: {
          score: number;
          body: string;
          userId: number;
          mediaItemId: number;
        };
        include?: unknown;
      }) {
        if (
          reviews.some(
            (review) =>
              review.userId === args.data.userId &&
              review.mediaItemId === args.data.mediaItemId,
          )
        ) {
          uniqueViolation();
        }
        const now = new Date();
        const row: ReviewRow = {
          id: reviewSeq++,
          ...args.data,
          createdAt: now,
          updatedAt: now,
        };
        reviews.push(row);
        return args.include ? withReviewRelations(row) : row;
      },
      async findMany(args: {
        where?: { mediaItemId?: number; userId?: number };
        include?: unknown;
        orderBy?: { createdAt: 'desc' | 'asc' };
      }) {
        let rows = reviews.filter((review) => {
          if (!args.where) {
            return true;
          }
          if (args.where.mediaItemId !== undefined) {
            return review.mediaItemId === args.where.mediaItemId;
          }
          if (args.where.userId !== undefined) {
            return review.userId === args.where.userId;
          }
          return true;
        });
        rows = [...rows].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        return rows.map((row) =>
          args.include ? withReviewRelations(row) : row,
        );
      },
      async update(args: {
        where: { id: number };
        data: { score?: number; body?: string };
        include?: unknown;
      }) {
        const row = reviews.find((review) => review.id === args.where.id);
        if (!row) {
          throw new Error('Review not found');
        }
        if (args.data.score !== undefined) {
          row.score = args.data.score;
        }
        if (args.data.body !== undefined) {
          row.body = args.data.body;
        }
        row.updatedAt = new Date();
        return args.include ? withReviewRelations(row) : row;
      },
      async delete(args: { where: { id: number } }) {
        const index = reviews.findIndex((review) => review.id === args.where.id);
        if (index >= 0) {
          reviews.splice(index, 1);
        }
      },
    },
    shelfEntry: {
      async findUnique(args: {
        where: { userId_mediaItemId: { userId: number; mediaItemId: number } };
        select?: Record<string, boolean>;
        include?: unknown;
      }) {
        const row = shelves.find(
          (entry) =>
            entry.userId === args.where.userId_mediaItemId.userId &&
            entry.mediaItemId === args.where.userId_mediaItemId.mediaItemId,
        );
        if (!row) {
          return null;
        }
        if (args.include) {
          return withShelfRelations(row);
        }
        return pick(row, args.select);
      },
      async upsert(args: {
        where: { userId_mediaItemId: { userId: number; mediaItemId: number } };
        create: {
          userId: number;
          mediaItemId: number;
          status: string;
          completedAt: Date | null;
        };
        update: { status: string; completedAt: Date | null };
        include?: unknown;
      }) {
        const existing = shelves.find(
          (entry) =>
            entry.userId === args.where.userId_mediaItemId.userId &&
            entry.mediaItemId === args.where.userId_mediaItemId.mediaItemId,
        );
        const now = new Date();

        if (!existing) {
          const created: ShelfRow = {
            id: shelfSeq++,
            ...args.create,
            createdAt: now,
            updatedAt: now,
          };
          shelves.push(created);
          return args.include ? withShelfRelations(created) : created;
        }

        existing.status = args.update.status;
        existing.completedAt = args.update.completedAt;
        existing.updatedAt = now;
        return args.include ? withShelfRelations(existing) : existing;
      },
      async findMany(args: {
        where: { userId: number; status?: string };
        include?: unknown;
        orderBy?: unknown;
      }) {
        const rows = shelves.filter((entry) => {
          if (entry.userId !== args.where.userId) {
            return false;
          }
          if (args.where.status) {
            return entry.status === args.where.status;
          }
          return true;
        });
        return rows.map((row) =>
          args.include ? withShelfRelations(row) : row,
        );
      },
      async count(args: {
        where: {
          userId: number;
          status: string;
          completedAt: { gte: Date; lt: Date };
        };
      }) {
        return shelves.filter((entry) => {
          if (entry.userId !== args.where.userId) {
            return false;
          }
          if (entry.status !== args.where.status || !entry.completedAt) {
            return false;
          }
          return (
            entry.completedAt >= args.where.completedAt.gte &&
            entry.completedAt < args.where.completedAt.lt
          );
        }).length;
      },
    },
    async $connect() {},
    async $disconnect() {},
  };
}
