import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ShelfEntryModel = runtime.Types.Result.DefaultSelection<Prisma.$ShelfEntryPayload>;
export type AggregateShelfEntry = {
    _count: ShelfEntryCountAggregateOutputType | null;
    _avg: ShelfEntryAvgAggregateOutputType | null;
    _sum: ShelfEntrySumAggregateOutputType | null;
    _min: ShelfEntryMinAggregateOutputType | null;
    _max: ShelfEntryMaxAggregateOutputType | null;
};
export type ShelfEntryAvgAggregateOutputType = {
    id: number | null;
    userId: number | null;
    mediaItemId: number | null;
};
export type ShelfEntrySumAggregateOutputType = {
    id: number | null;
    userId: number | null;
    mediaItemId: number | null;
};
export type ShelfEntryMinAggregateOutputType = {
    id: number | null;
    status: $Enums.ShelfStatus | null;
    userId: number | null;
    mediaItemId: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    completedAt: Date | null;
};
export type ShelfEntryMaxAggregateOutputType = {
    id: number | null;
    status: $Enums.ShelfStatus | null;
    userId: number | null;
    mediaItemId: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    completedAt: Date | null;
};
export type ShelfEntryCountAggregateOutputType = {
    id: number;
    status: number;
    userId: number;
    mediaItemId: number;
    createdAt: number;
    updatedAt: number;
    completedAt: number;
    _all: number;
};
export type ShelfEntryAvgAggregateInputType = {
    id?: true;
    userId?: true;
    mediaItemId?: true;
};
export type ShelfEntrySumAggregateInputType = {
    id?: true;
    userId?: true;
    mediaItemId?: true;
};
export type ShelfEntryMinAggregateInputType = {
    id?: true;
    status?: true;
    userId?: true;
    mediaItemId?: true;
    createdAt?: true;
    updatedAt?: true;
    completedAt?: true;
};
export type ShelfEntryMaxAggregateInputType = {
    id?: true;
    status?: true;
    userId?: true;
    mediaItemId?: true;
    createdAt?: true;
    updatedAt?: true;
    completedAt?: true;
};
export type ShelfEntryCountAggregateInputType = {
    id?: true;
    status?: true;
    userId?: true;
    mediaItemId?: true;
    createdAt?: true;
    updatedAt?: true;
    completedAt?: true;
    _all?: true;
};
export type ShelfEntryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ShelfEntryWhereInput;
    orderBy?: Prisma.ShelfEntryOrderByWithRelationInput | Prisma.ShelfEntryOrderByWithRelationInput[];
    cursor?: Prisma.ShelfEntryWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ShelfEntryCountAggregateInputType;
    _avg?: ShelfEntryAvgAggregateInputType;
    _sum?: ShelfEntrySumAggregateInputType;
    _min?: ShelfEntryMinAggregateInputType;
    _max?: ShelfEntryMaxAggregateInputType;
};
export type GetShelfEntryAggregateType<T extends ShelfEntryAggregateArgs> = {
    [P in keyof T & keyof AggregateShelfEntry]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateShelfEntry[P]> : Prisma.GetScalarType<T[P], AggregateShelfEntry[P]>;
};
export type ShelfEntryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ShelfEntryWhereInput;
    orderBy?: Prisma.ShelfEntryOrderByWithAggregationInput | Prisma.ShelfEntryOrderByWithAggregationInput[];
    by: Prisma.ShelfEntryScalarFieldEnum[] | Prisma.ShelfEntryScalarFieldEnum;
    having?: Prisma.ShelfEntryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ShelfEntryCountAggregateInputType | true;
    _avg?: ShelfEntryAvgAggregateInputType;
    _sum?: ShelfEntrySumAggregateInputType;
    _min?: ShelfEntryMinAggregateInputType;
    _max?: ShelfEntryMaxAggregateInputType;
};
export type ShelfEntryGroupByOutputType = {
    id: number;
    status: $Enums.ShelfStatus;
    userId: number;
    mediaItemId: number;
    createdAt: Date;
    updatedAt: Date;
    completedAt: Date | null;
    _count: ShelfEntryCountAggregateOutputType | null;
    _avg: ShelfEntryAvgAggregateOutputType | null;
    _sum: ShelfEntrySumAggregateOutputType | null;
    _min: ShelfEntryMinAggregateOutputType | null;
    _max: ShelfEntryMaxAggregateOutputType | null;
};
export type GetShelfEntryGroupByPayload<T extends ShelfEntryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ShelfEntryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ShelfEntryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ShelfEntryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ShelfEntryGroupByOutputType[P]>;
}>>;
export type ShelfEntryWhereInput = {
    AND?: Prisma.ShelfEntryWhereInput | Prisma.ShelfEntryWhereInput[];
    OR?: Prisma.ShelfEntryWhereInput[];
    NOT?: Prisma.ShelfEntryWhereInput | Prisma.ShelfEntryWhereInput[];
    id?: Prisma.IntFilter<"ShelfEntry"> | number;
    status?: Prisma.EnumShelfStatusFilter<"ShelfEntry"> | $Enums.ShelfStatus;
    userId?: Prisma.IntFilter<"ShelfEntry"> | number;
    mediaItemId?: Prisma.IntFilter<"ShelfEntry"> | number;
    createdAt?: Prisma.DateTimeFilter<"ShelfEntry"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ShelfEntry"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"ShelfEntry"> | Date | string | null;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    mediaItem?: Prisma.XOR<Prisma.MediaItemScalarRelationFilter, Prisma.MediaItemWhereInput>;
};
export type ShelfEntryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    mediaItemId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    mediaItem?: Prisma.MediaItemOrderByWithRelationInput;
};
export type ShelfEntryWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    userId_mediaItemId?: Prisma.ShelfEntryUserIdMediaItemIdCompoundUniqueInput;
    AND?: Prisma.ShelfEntryWhereInput | Prisma.ShelfEntryWhereInput[];
    OR?: Prisma.ShelfEntryWhereInput[];
    NOT?: Prisma.ShelfEntryWhereInput | Prisma.ShelfEntryWhereInput[];
    status?: Prisma.EnumShelfStatusFilter<"ShelfEntry"> | $Enums.ShelfStatus;
    userId?: Prisma.IntFilter<"ShelfEntry"> | number;
    mediaItemId?: Prisma.IntFilter<"ShelfEntry"> | number;
    createdAt?: Prisma.DateTimeFilter<"ShelfEntry"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ShelfEntry"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"ShelfEntry"> | Date | string | null;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    mediaItem?: Prisma.XOR<Prisma.MediaItemScalarRelationFilter, Prisma.MediaItemWhereInput>;
}, "id" | "userId_mediaItemId">;
export type ShelfEntryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    mediaItemId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ShelfEntryCountOrderByAggregateInput;
    _avg?: Prisma.ShelfEntryAvgOrderByAggregateInput;
    _max?: Prisma.ShelfEntryMaxOrderByAggregateInput;
    _min?: Prisma.ShelfEntryMinOrderByAggregateInput;
    _sum?: Prisma.ShelfEntrySumOrderByAggregateInput;
};
export type ShelfEntryScalarWhereWithAggregatesInput = {
    AND?: Prisma.ShelfEntryScalarWhereWithAggregatesInput | Prisma.ShelfEntryScalarWhereWithAggregatesInput[];
    OR?: Prisma.ShelfEntryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ShelfEntryScalarWhereWithAggregatesInput | Prisma.ShelfEntryScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"ShelfEntry"> | number;
    status?: Prisma.EnumShelfStatusWithAggregatesFilter<"ShelfEntry"> | $Enums.ShelfStatus;
    userId?: Prisma.IntWithAggregatesFilter<"ShelfEntry"> | number;
    mediaItemId?: Prisma.IntWithAggregatesFilter<"ShelfEntry"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ShelfEntry"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"ShelfEntry"> | Date | string;
    completedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"ShelfEntry"> | Date | string | null;
};
export type ShelfEntryCreateInput = {
    status: $Enums.ShelfStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
    user: Prisma.UserCreateNestedOneWithoutShelfEntriesInput;
    mediaItem: Prisma.MediaItemCreateNestedOneWithoutShelfEntriesInput;
};
export type ShelfEntryUncheckedCreateInput = {
    id?: number;
    status: $Enums.ShelfStatus;
    userId: number;
    mediaItemId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
};
export type ShelfEntryUpdateInput = {
    status?: Prisma.EnumShelfStatusFieldUpdateOperationsInput | $Enums.ShelfStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    user?: Prisma.UserUpdateOneRequiredWithoutShelfEntriesNestedInput;
    mediaItem?: Prisma.MediaItemUpdateOneRequiredWithoutShelfEntriesNestedInput;
};
export type ShelfEntryUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumShelfStatusFieldUpdateOperationsInput | $Enums.ShelfStatus;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    mediaItemId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ShelfEntryCreateManyInput = {
    id?: number;
    status: $Enums.ShelfStatus;
    userId: number;
    mediaItemId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
};
export type ShelfEntryUpdateManyMutationInput = {
    status?: Prisma.EnumShelfStatusFieldUpdateOperationsInput | $Enums.ShelfStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ShelfEntryUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumShelfStatusFieldUpdateOperationsInput | $Enums.ShelfStatus;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    mediaItemId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ShelfEntryListRelationFilter = {
    every?: Prisma.ShelfEntryWhereInput;
    some?: Prisma.ShelfEntryWhereInput;
    none?: Prisma.ShelfEntryWhereInput;
};
export type ShelfEntryOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ShelfEntryUserIdMediaItemIdCompoundUniqueInput = {
    userId: number;
    mediaItemId: number;
};
export type ShelfEntryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    mediaItemId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
};
export type ShelfEntryAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    mediaItemId?: Prisma.SortOrder;
};
export type ShelfEntryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    mediaItemId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
};
export type ShelfEntryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    mediaItemId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
};
export type ShelfEntrySumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    mediaItemId?: Prisma.SortOrder;
};
export type ShelfEntryCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ShelfEntryCreateWithoutUserInput, Prisma.ShelfEntryUncheckedCreateWithoutUserInput> | Prisma.ShelfEntryCreateWithoutUserInput[] | Prisma.ShelfEntryUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ShelfEntryCreateOrConnectWithoutUserInput | Prisma.ShelfEntryCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ShelfEntryCreateManyUserInputEnvelope;
    connect?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
};
export type ShelfEntryUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ShelfEntryCreateWithoutUserInput, Prisma.ShelfEntryUncheckedCreateWithoutUserInput> | Prisma.ShelfEntryCreateWithoutUserInput[] | Prisma.ShelfEntryUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ShelfEntryCreateOrConnectWithoutUserInput | Prisma.ShelfEntryCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ShelfEntryCreateManyUserInputEnvelope;
    connect?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
};
export type ShelfEntryUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ShelfEntryCreateWithoutUserInput, Prisma.ShelfEntryUncheckedCreateWithoutUserInput> | Prisma.ShelfEntryCreateWithoutUserInput[] | Prisma.ShelfEntryUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ShelfEntryCreateOrConnectWithoutUserInput | Prisma.ShelfEntryCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ShelfEntryUpsertWithWhereUniqueWithoutUserInput | Prisma.ShelfEntryUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ShelfEntryCreateManyUserInputEnvelope;
    set?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    disconnect?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    delete?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    connect?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    update?: Prisma.ShelfEntryUpdateWithWhereUniqueWithoutUserInput | Prisma.ShelfEntryUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ShelfEntryUpdateManyWithWhereWithoutUserInput | Prisma.ShelfEntryUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ShelfEntryScalarWhereInput | Prisma.ShelfEntryScalarWhereInput[];
};
export type ShelfEntryUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ShelfEntryCreateWithoutUserInput, Prisma.ShelfEntryUncheckedCreateWithoutUserInput> | Prisma.ShelfEntryCreateWithoutUserInput[] | Prisma.ShelfEntryUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ShelfEntryCreateOrConnectWithoutUserInput | Prisma.ShelfEntryCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ShelfEntryUpsertWithWhereUniqueWithoutUserInput | Prisma.ShelfEntryUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ShelfEntryCreateManyUserInputEnvelope;
    set?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    disconnect?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    delete?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    connect?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    update?: Prisma.ShelfEntryUpdateWithWhereUniqueWithoutUserInput | Prisma.ShelfEntryUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ShelfEntryUpdateManyWithWhereWithoutUserInput | Prisma.ShelfEntryUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ShelfEntryScalarWhereInput | Prisma.ShelfEntryScalarWhereInput[];
};
export type ShelfEntryCreateNestedManyWithoutMediaItemInput = {
    create?: Prisma.XOR<Prisma.ShelfEntryCreateWithoutMediaItemInput, Prisma.ShelfEntryUncheckedCreateWithoutMediaItemInput> | Prisma.ShelfEntryCreateWithoutMediaItemInput[] | Prisma.ShelfEntryUncheckedCreateWithoutMediaItemInput[];
    connectOrCreate?: Prisma.ShelfEntryCreateOrConnectWithoutMediaItemInput | Prisma.ShelfEntryCreateOrConnectWithoutMediaItemInput[];
    createMany?: Prisma.ShelfEntryCreateManyMediaItemInputEnvelope;
    connect?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
};
export type ShelfEntryUncheckedCreateNestedManyWithoutMediaItemInput = {
    create?: Prisma.XOR<Prisma.ShelfEntryCreateWithoutMediaItemInput, Prisma.ShelfEntryUncheckedCreateWithoutMediaItemInput> | Prisma.ShelfEntryCreateWithoutMediaItemInput[] | Prisma.ShelfEntryUncheckedCreateWithoutMediaItemInput[];
    connectOrCreate?: Prisma.ShelfEntryCreateOrConnectWithoutMediaItemInput | Prisma.ShelfEntryCreateOrConnectWithoutMediaItemInput[];
    createMany?: Prisma.ShelfEntryCreateManyMediaItemInputEnvelope;
    connect?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
};
export type ShelfEntryUpdateManyWithoutMediaItemNestedInput = {
    create?: Prisma.XOR<Prisma.ShelfEntryCreateWithoutMediaItemInput, Prisma.ShelfEntryUncheckedCreateWithoutMediaItemInput> | Prisma.ShelfEntryCreateWithoutMediaItemInput[] | Prisma.ShelfEntryUncheckedCreateWithoutMediaItemInput[];
    connectOrCreate?: Prisma.ShelfEntryCreateOrConnectWithoutMediaItemInput | Prisma.ShelfEntryCreateOrConnectWithoutMediaItemInput[];
    upsert?: Prisma.ShelfEntryUpsertWithWhereUniqueWithoutMediaItemInput | Prisma.ShelfEntryUpsertWithWhereUniqueWithoutMediaItemInput[];
    createMany?: Prisma.ShelfEntryCreateManyMediaItemInputEnvelope;
    set?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    disconnect?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    delete?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    connect?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    update?: Prisma.ShelfEntryUpdateWithWhereUniqueWithoutMediaItemInput | Prisma.ShelfEntryUpdateWithWhereUniqueWithoutMediaItemInput[];
    updateMany?: Prisma.ShelfEntryUpdateManyWithWhereWithoutMediaItemInput | Prisma.ShelfEntryUpdateManyWithWhereWithoutMediaItemInput[];
    deleteMany?: Prisma.ShelfEntryScalarWhereInput | Prisma.ShelfEntryScalarWhereInput[];
};
export type ShelfEntryUncheckedUpdateManyWithoutMediaItemNestedInput = {
    create?: Prisma.XOR<Prisma.ShelfEntryCreateWithoutMediaItemInput, Prisma.ShelfEntryUncheckedCreateWithoutMediaItemInput> | Prisma.ShelfEntryCreateWithoutMediaItemInput[] | Prisma.ShelfEntryUncheckedCreateWithoutMediaItemInput[];
    connectOrCreate?: Prisma.ShelfEntryCreateOrConnectWithoutMediaItemInput | Prisma.ShelfEntryCreateOrConnectWithoutMediaItemInput[];
    upsert?: Prisma.ShelfEntryUpsertWithWhereUniqueWithoutMediaItemInput | Prisma.ShelfEntryUpsertWithWhereUniqueWithoutMediaItemInput[];
    createMany?: Prisma.ShelfEntryCreateManyMediaItemInputEnvelope;
    set?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    disconnect?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    delete?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    connect?: Prisma.ShelfEntryWhereUniqueInput | Prisma.ShelfEntryWhereUniqueInput[];
    update?: Prisma.ShelfEntryUpdateWithWhereUniqueWithoutMediaItemInput | Prisma.ShelfEntryUpdateWithWhereUniqueWithoutMediaItemInput[];
    updateMany?: Prisma.ShelfEntryUpdateManyWithWhereWithoutMediaItemInput | Prisma.ShelfEntryUpdateManyWithWhereWithoutMediaItemInput[];
    deleteMany?: Prisma.ShelfEntryScalarWhereInput | Prisma.ShelfEntryScalarWhereInput[];
};
export type EnumShelfStatusFieldUpdateOperationsInput = {
    set?: $Enums.ShelfStatus;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type ShelfEntryCreateWithoutUserInput = {
    status: $Enums.ShelfStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
    mediaItem: Prisma.MediaItemCreateNestedOneWithoutShelfEntriesInput;
};
export type ShelfEntryUncheckedCreateWithoutUserInput = {
    id?: number;
    status: $Enums.ShelfStatus;
    mediaItemId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
};
export type ShelfEntryCreateOrConnectWithoutUserInput = {
    where: Prisma.ShelfEntryWhereUniqueInput;
    create: Prisma.XOR<Prisma.ShelfEntryCreateWithoutUserInput, Prisma.ShelfEntryUncheckedCreateWithoutUserInput>;
};
export type ShelfEntryCreateManyUserInputEnvelope = {
    data: Prisma.ShelfEntryCreateManyUserInput | Prisma.ShelfEntryCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type ShelfEntryUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.ShelfEntryWhereUniqueInput;
    update: Prisma.XOR<Prisma.ShelfEntryUpdateWithoutUserInput, Prisma.ShelfEntryUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.ShelfEntryCreateWithoutUserInput, Prisma.ShelfEntryUncheckedCreateWithoutUserInput>;
};
export type ShelfEntryUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.ShelfEntryWhereUniqueInput;
    data: Prisma.XOR<Prisma.ShelfEntryUpdateWithoutUserInput, Prisma.ShelfEntryUncheckedUpdateWithoutUserInput>;
};
export type ShelfEntryUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.ShelfEntryScalarWhereInput;
    data: Prisma.XOR<Prisma.ShelfEntryUpdateManyMutationInput, Prisma.ShelfEntryUncheckedUpdateManyWithoutUserInput>;
};
export type ShelfEntryScalarWhereInput = {
    AND?: Prisma.ShelfEntryScalarWhereInput | Prisma.ShelfEntryScalarWhereInput[];
    OR?: Prisma.ShelfEntryScalarWhereInput[];
    NOT?: Prisma.ShelfEntryScalarWhereInput | Prisma.ShelfEntryScalarWhereInput[];
    id?: Prisma.IntFilter<"ShelfEntry"> | number;
    status?: Prisma.EnumShelfStatusFilter<"ShelfEntry"> | $Enums.ShelfStatus;
    userId?: Prisma.IntFilter<"ShelfEntry"> | number;
    mediaItemId?: Prisma.IntFilter<"ShelfEntry"> | number;
    createdAt?: Prisma.DateTimeFilter<"ShelfEntry"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ShelfEntry"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"ShelfEntry"> | Date | string | null;
};
export type ShelfEntryCreateWithoutMediaItemInput = {
    status: $Enums.ShelfStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
    user: Prisma.UserCreateNestedOneWithoutShelfEntriesInput;
};
export type ShelfEntryUncheckedCreateWithoutMediaItemInput = {
    id?: number;
    status: $Enums.ShelfStatus;
    userId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
};
export type ShelfEntryCreateOrConnectWithoutMediaItemInput = {
    where: Prisma.ShelfEntryWhereUniqueInput;
    create: Prisma.XOR<Prisma.ShelfEntryCreateWithoutMediaItemInput, Prisma.ShelfEntryUncheckedCreateWithoutMediaItemInput>;
};
export type ShelfEntryCreateManyMediaItemInputEnvelope = {
    data: Prisma.ShelfEntryCreateManyMediaItemInput | Prisma.ShelfEntryCreateManyMediaItemInput[];
    skipDuplicates?: boolean;
};
export type ShelfEntryUpsertWithWhereUniqueWithoutMediaItemInput = {
    where: Prisma.ShelfEntryWhereUniqueInput;
    update: Prisma.XOR<Prisma.ShelfEntryUpdateWithoutMediaItemInput, Prisma.ShelfEntryUncheckedUpdateWithoutMediaItemInput>;
    create: Prisma.XOR<Prisma.ShelfEntryCreateWithoutMediaItemInput, Prisma.ShelfEntryUncheckedCreateWithoutMediaItemInput>;
};
export type ShelfEntryUpdateWithWhereUniqueWithoutMediaItemInput = {
    where: Prisma.ShelfEntryWhereUniqueInput;
    data: Prisma.XOR<Prisma.ShelfEntryUpdateWithoutMediaItemInput, Prisma.ShelfEntryUncheckedUpdateWithoutMediaItemInput>;
};
export type ShelfEntryUpdateManyWithWhereWithoutMediaItemInput = {
    where: Prisma.ShelfEntryScalarWhereInput;
    data: Prisma.XOR<Prisma.ShelfEntryUpdateManyMutationInput, Prisma.ShelfEntryUncheckedUpdateManyWithoutMediaItemInput>;
};
export type ShelfEntryCreateManyUserInput = {
    id?: number;
    status: $Enums.ShelfStatus;
    mediaItemId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
};
export type ShelfEntryUpdateWithoutUserInput = {
    status?: Prisma.EnumShelfStatusFieldUpdateOperationsInput | $Enums.ShelfStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mediaItem?: Prisma.MediaItemUpdateOneRequiredWithoutShelfEntriesNestedInput;
};
export type ShelfEntryUncheckedUpdateWithoutUserInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumShelfStatusFieldUpdateOperationsInput | $Enums.ShelfStatus;
    mediaItemId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ShelfEntryUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumShelfStatusFieldUpdateOperationsInput | $Enums.ShelfStatus;
    mediaItemId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ShelfEntryCreateManyMediaItemInput = {
    id?: number;
    status: $Enums.ShelfStatus;
    userId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
};
export type ShelfEntryUpdateWithoutMediaItemInput = {
    status?: Prisma.EnumShelfStatusFieldUpdateOperationsInput | $Enums.ShelfStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    user?: Prisma.UserUpdateOneRequiredWithoutShelfEntriesNestedInput;
};
export type ShelfEntryUncheckedUpdateWithoutMediaItemInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumShelfStatusFieldUpdateOperationsInput | $Enums.ShelfStatus;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ShelfEntryUncheckedUpdateManyWithoutMediaItemInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumShelfStatusFieldUpdateOperationsInput | $Enums.ShelfStatus;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ShelfEntrySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    status?: boolean;
    userId?: boolean;
    mediaItemId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    completedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    mediaItem?: boolean | Prisma.MediaItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["shelfEntry"]>;
export type ShelfEntrySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    status?: boolean;
    userId?: boolean;
    mediaItemId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    completedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    mediaItem?: boolean | Prisma.MediaItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["shelfEntry"]>;
export type ShelfEntrySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    status?: boolean;
    userId?: boolean;
    mediaItemId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    completedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    mediaItem?: boolean | Prisma.MediaItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["shelfEntry"]>;
export type ShelfEntrySelectScalar = {
    id?: boolean;
    status?: boolean;
    userId?: boolean;
    mediaItemId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    completedAt?: boolean;
};
export type ShelfEntryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "status" | "userId" | "mediaItemId" | "createdAt" | "updatedAt" | "completedAt", ExtArgs["result"]["shelfEntry"]>;
export type ShelfEntryInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    mediaItem?: boolean | Prisma.MediaItemDefaultArgs<ExtArgs>;
};
export type ShelfEntryIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    mediaItem?: boolean | Prisma.MediaItemDefaultArgs<ExtArgs>;
};
export type ShelfEntryIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    mediaItem?: boolean | Prisma.MediaItemDefaultArgs<ExtArgs>;
};
export type $ShelfEntryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ShelfEntry";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        mediaItem: Prisma.$MediaItemPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        status: $Enums.ShelfStatus;
        userId: number;
        mediaItemId: number;
        createdAt: Date;
        updatedAt: Date;
        completedAt: Date | null;
    }, ExtArgs["result"]["shelfEntry"]>;
    composites: {};
};
export type ShelfEntryGetPayload<S extends boolean | null | undefined | ShelfEntryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ShelfEntryPayload, S>;
export type ShelfEntryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ShelfEntryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ShelfEntryCountAggregateInputType | true;
};
export interface ShelfEntryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ShelfEntry'];
        meta: {
            name: 'ShelfEntry';
        };
    };
    findUnique<T extends ShelfEntryFindUniqueArgs>(args: Prisma.SelectSubset<T, ShelfEntryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ShelfEntryClient<runtime.Types.Result.GetResult<Prisma.$ShelfEntryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ShelfEntryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ShelfEntryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ShelfEntryClient<runtime.Types.Result.GetResult<Prisma.$ShelfEntryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ShelfEntryFindFirstArgs>(args?: Prisma.SelectSubset<T, ShelfEntryFindFirstArgs<ExtArgs>>): Prisma.Prisma__ShelfEntryClient<runtime.Types.Result.GetResult<Prisma.$ShelfEntryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ShelfEntryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ShelfEntryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ShelfEntryClient<runtime.Types.Result.GetResult<Prisma.$ShelfEntryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ShelfEntryFindManyArgs>(args?: Prisma.SelectSubset<T, ShelfEntryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ShelfEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ShelfEntryCreateArgs>(args: Prisma.SelectSubset<T, ShelfEntryCreateArgs<ExtArgs>>): Prisma.Prisma__ShelfEntryClient<runtime.Types.Result.GetResult<Prisma.$ShelfEntryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ShelfEntryCreateManyArgs>(args?: Prisma.SelectSubset<T, ShelfEntryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ShelfEntryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ShelfEntryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ShelfEntryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ShelfEntryDeleteArgs>(args: Prisma.SelectSubset<T, ShelfEntryDeleteArgs<ExtArgs>>): Prisma.Prisma__ShelfEntryClient<runtime.Types.Result.GetResult<Prisma.$ShelfEntryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ShelfEntryUpdateArgs>(args: Prisma.SelectSubset<T, ShelfEntryUpdateArgs<ExtArgs>>): Prisma.Prisma__ShelfEntryClient<runtime.Types.Result.GetResult<Prisma.$ShelfEntryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ShelfEntryDeleteManyArgs>(args?: Prisma.SelectSubset<T, ShelfEntryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ShelfEntryUpdateManyArgs>(args: Prisma.SelectSubset<T, ShelfEntryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ShelfEntryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ShelfEntryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ShelfEntryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ShelfEntryUpsertArgs>(args: Prisma.SelectSubset<T, ShelfEntryUpsertArgs<ExtArgs>>): Prisma.Prisma__ShelfEntryClient<runtime.Types.Result.GetResult<Prisma.$ShelfEntryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ShelfEntryCountArgs>(args?: Prisma.Subset<T, ShelfEntryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ShelfEntryCountAggregateOutputType> : number>;
    aggregate<T extends ShelfEntryAggregateArgs>(args: Prisma.Subset<T, ShelfEntryAggregateArgs>): Prisma.PrismaPromise<GetShelfEntryAggregateType<T>>;
    groupBy<T extends ShelfEntryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ShelfEntryGroupByArgs['orderBy'];
    } : {
        orderBy?: ShelfEntryGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ShelfEntryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetShelfEntryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ShelfEntryFieldRefs;
}
export interface Prisma__ShelfEntryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    mediaItem<T extends Prisma.MediaItemDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaItemDefaultArgs<ExtArgs>>): Prisma.Prisma__MediaItemClient<runtime.Types.Result.GetResult<Prisma.$MediaItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ShelfEntryFieldRefs {
    readonly id: Prisma.FieldRef<"ShelfEntry", 'Int'>;
    readonly status: Prisma.FieldRef<"ShelfEntry", 'ShelfStatus'>;
    readonly userId: Prisma.FieldRef<"ShelfEntry", 'Int'>;
    readonly mediaItemId: Prisma.FieldRef<"ShelfEntry", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"ShelfEntry", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"ShelfEntry", 'DateTime'>;
    readonly completedAt: Prisma.FieldRef<"ShelfEntry", 'DateTime'>;
}
export type ShelfEntryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ShelfEntrySelect<ExtArgs> | null;
    omit?: Prisma.ShelfEntryOmit<ExtArgs> | null;
    include?: Prisma.ShelfEntryInclude<ExtArgs> | null;
    where: Prisma.ShelfEntryWhereUniqueInput;
};
export type ShelfEntryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ShelfEntrySelect<ExtArgs> | null;
    omit?: Prisma.ShelfEntryOmit<ExtArgs> | null;
    include?: Prisma.ShelfEntryInclude<ExtArgs> | null;
    where: Prisma.ShelfEntryWhereUniqueInput;
};
export type ShelfEntryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ShelfEntrySelect<ExtArgs> | null;
    omit?: Prisma.ShelfEntryOmit<ExtArgs> | null;
    include?: Prisma.ShelfEntryInclude<ExtArgs> | null;
    where?: Prisma.ShelfEntryWhereInput;
    orderBy?: Prisma.ShelfEntryOrderByWithRelationInput | Prisma.ShelfEntryOrderByWithRelationInput[];
    cursor?: Prisma.ShelfEntryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ShelfEntryScalarFieldEnum | Prisma.ShelfEntryScalarFieldEnum[];
};
export type ShelfEntryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ShelfEntrySelect<ExtArgs> | null;
    omit?: Prisma.ShelfEntryOmit<ExtArgs> | null;
    include?: Prisma.ShelfEntryInclude<ExtArgs> | null;
    where?: Prisma.ShelfEntryWhereInput;
    orderBy?: Prisma.ShelfEntryOrderByWithRelationInput | Prisma.ShelfEntryOrderByWithRelationInput[];
    cursor?: Prisma.ShelfEntryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ShelfEntryScalarFieldEnum | Prisma.ShelfEntryScalarFieldEnum[];
};
export type ShelfEntryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ShelfEntrySelect<ExtArgs> | null;
    omit?: Prisma.ShelfEntryOmit<ExtArgs> | null;
    include?: Prisma.ShelfEntryInclude<ExtArgs> | null;
    where?: Prisma.ShelfEntryWhereInput;
    orderBy?: Prisma.ShelfEntryOrderByWithRelationInput | Prisma.ShelfEntryOrderByWithRelationInput[];
    cursor?: Prisma.ShelfEntryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ShelfEntryScalarFieldEnum | Prisma.ShelfEntryScalarFieldEnum[];
};
export type ShelfEntryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ShelfEntrySelect<ExtArgs> | null;
    omit?: Prisma.ShelfEntryOmit<ExtArgs> | null;
    include?: Prisma.ShelfEntryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ShelfEntryCreateInput, Prisma.ShelfEntryUncheckedCreateInput>;
};
export type ShelfEntryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ShelfEntryCreateManyInput | Prisma.ShelfEntryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ShelfEntryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ShelfEntrySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ShelfEntryOmit<ExtArgs> | null;
    data: Prisma.ShelfEntryCreateManyInput | Prisma.ShelfEntryCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ShelfEntryIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ShelfEntryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ShelfEntrySelect<ExtArgs> | null;
    omit?: Prisma.ShelfEntryOmit<ExtArgs> | null;
    include?: Prisma.ShelfEntryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ShelfEntryUpdateInput, Prisma.ShelfEntryUncheckedUpdateInput>;
    where: Prisma.ShelfEntryWhereUniqueInput;
};
export type ShelfEntryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ShelfEntryUpdateManyMutationInput, Prisma.ShelfEntryUncheckedUpdateManyInput>;
    where?: Prisma.ShelfEntryWhereInput;
    limit?: number;
};
export type ShelfEntryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ShelfEntrySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ShelfEntryOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ShelfEntryUpdateManyMutationInput, Prisma.ShelfEntryUncheckedUpdateManyInput>;
    where?: Prisma.ShelfEntryWhereInput;
    limit?: number;
    include?: Prisma.ShelfEntryIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ShelfEntryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ShelfEntrySelect<ExtArgs> | null;
    omit?: Prisma.ShelfEntryOmit<ExtArgs> | null;
    include?: Prisma.ShelfEntryInclude<ExtArgs> | null;
    where: Prisma.ShelfEntryWhereUniqueInput;
    create: Prisma.XOR<Prisma.ShelfEntryCreateInput, Prisma.ShelfEntryUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ShelfEntryUpdateInput, Prisma.ShelfEntryUncheckedUpdateInput>;
};
export type ShelfEntryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ShelfEntrySelect<ExtArgs> | null;
    omit?: Prisma.ShelfEntryOmit<ExtArgs> | null;
    include?: Prisma.ShelfEntryInclude<ExtArgs> | null;
    where: Prisma.ShelfEntryWhereUniqueInput;
};
export type ShelfEntryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ShelfEntryWhereInput;
    limit?: number;
};
export type ShelfEntryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ShelfEntrySelect<ExtArgs> | null;
    omit?: Prisma.ShelfEntryOmit<ExtArgs> | null;
    include?: Prisma.ShelfEntryInclude<ExtArgs> | null;
};
