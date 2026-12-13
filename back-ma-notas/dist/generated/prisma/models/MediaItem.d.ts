import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MediaItemModel = runtime.Types.Result.DefaultSelection<Prisma.$MediaItemPayload>;
export type AggregateMediaItem = {
    _count: MediaItemCountAggregateOutputType | null;
    _avg: MediaItemAvgAggregateOutputType | null;
    _sum: MediaItemSumAggregateOutputType | null;
    _min: MediaItemMinAggregateOutputType | null;
    _max: MediaItemMaxAggregateOutputType | null;
};
export type MediaItemAvgAggregateOutputType = {
    id: number | null;
    externalRating: number | null;
};
export type MediaItemSumAggregateOutputType = {
    id: number | null;
    externalRating: number | null;
};
export type MediaItemMinAggregateOutputType = {
    id: number | null;
    type: $Enums.MediaType | null;
    externalId: string | null;
    title: string | null;
    description: string | null;
    imageUrl: string | null;
    creator: string | null;
    releaseDate: string | null;
    externalRating: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type MediaItemMaxAggregateOutputType = {
    id: number | null;
    type: $Enums.MediaType | null;
    externalId: string | null;
    title: string | null;
    description: string | null;
    imageUrl: string | null;
    creator: string | null;
    releaseDate: string | null;
    externalRating: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type MediaItemCountAggregateOutputType = {
    id: number;
    type: number;
    externalId: number;
    title: number;
    description: number;
    imageUrl: number;
    creator: number;
    releaseDate: number;
    externalRating: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type MediaItemAvgAggregateInputType = {
    id?: true;
    externalRating?: true;
};
export type MediaItemSumAggregateInputType = {
    id?: true;
    externalRating?: true;
};
export type MediaItemMinAggregateInputType = {
    id?: true;
    type?: true;
    externalId?: true;
    title?: true;
    description?: true;
    imageUrl?: true;
    creator?: true;
    releaseDate?: true;
    externalRating?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type MediaItemMaxAggregateInputType = {
    id?: true;
    type?: true;
    externalId?: true;
    title?: true;
    description?: true;
    imageUrl?: true;
    creator?: true;
    releaseDate?: true;
    externalRating?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type MediaItemCountAggregateInputType = {
    id?: true;
    type?: true;
    externalId?: true;
    title?: true;
    description?: true;
    imageUrl?: true;
    creator?: true;
    releaseDate?: true;
    externalRating?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type MediaItemAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MediaItemWhereInput;
    orderBy?: Prisma.MediaItemOrderByWithRelationInput | Prisma.MediaItemOrderByWithRelationInput[];
    cursor?: Prisma.MediaItemWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MediaItemCountAggregateInputType;
    _avg?: MediaItemAvgAggregateInputType;
    _sum?: MediaItemSumAggregateInputType;
    _min?: MediaItemMinAggregateInputType;
    _max?: MediaItemMaxAggregateInputType;
};
export type GetMediaItemAggregateType<T extends MediaItemAggregateArgs> = {
    [P in keyof T & keyof AggregateMediaItem]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMediaItem[P]> : Prisma.GetScalarType<T[P], AggregateMediaItem[P]>;
};
export type MediaItemGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MediaItemWhereInput;
    orderBy?: Prisma.MediaItemOrderByWithAggregationInput | Prisma.MediaItemOrderByWithAggregationInput[];
    by: Prisma.MediaItemScalarFieldEnum[] | Prisma.MediaItemScalarFieldEnum;
    having?: Prisma.MediaItemScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MediaItemCountAggregateInputType | true;
    _avg?: MediaItemAvgAggregateInputType;
    _sum?: MediaItemSumAggregateInputType;
    _min?: MediaItemMinAggregateInputType;
    _max?: MediaItemMaxAggregateInputType;
};
export type MediaItemGroupByOutputType = {
    id: number;
    type: $Enums.MediaType;
    externalId: string;
    title: string;
    description: string | null;
    imageUrl: string | null;
    creator: string | null;
    releaseDate: string | null;
    externalRating: number | null;
    createdAt: Date;
    updatedAt: Date;
    _count: MediaItemCountAggregateOutputType | null;
    _avg: MediaItemAvgAggregateOutputType | null;
    _sum: MediaItemSumAggregateOutputType | null;
    _min: MediaItemMinAggregateOutputType | null;
    _max: MediaItemMaxAggregateOutputType | null;
};
export type GetMediaItemGroupByPayload<T extends MediaItemGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MediaItemGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MediaItemGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MediaItemGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MediaItemGroupByOutputType[P]>;
}>>;
export type MediaItemWhereInput = {
    AND?: Prisma.MediaItemWhereInput | Prisma.MediaItemWhereInput[];
    OR?: Prisma.MediaItemWhereInput[];
    NOT?: Prisma.MediaItemWhereInput | Prisma.MediaItemWhereInput[];
    id?: Prisma.IntFilter<"MediaItem"> | number;
    type?: Prisma.EnumMediaTypeFilter<"MediaItem"> | $Enums.MediaType;
    externalId?: Prisma.StringFilter<"MediaItem"> | string;
    title?: Prisma.StringFilter<"MediaItem"> | string;
    description?: Prisma.StringNullableFilter<"MediaItem"> | string | null;
    imageUrl?: Prisma.StringNullableFilter<"MediaItem"> | string | null;
    creator?: Prisma.StringNullableFilter<"MediaItem"> | string | null;
    releaseDate?: Prisma.StringNullableFilter<"MediaItem"> | string | null;
    externalRating?: Prisma.FloatNullableFilter<"MediaItem"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"MediaItem"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MediaItem"> | Date | string;
    reviews?: Prisma.ReviewListRelationFilter;
    shelfEntries?: Prisma.ShelfEntryListRelationFilter;
};
export type MediaItemOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    externalId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    imageUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    creator?: Prisma.SortOrderInput | Prisma.SortOrder;
    releaseDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    externalRating?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    reviews?: Prisma.ReviewOrderByRelationAggregateInput;
    shelfEntries?: Prisma.ShelfEntryOrderByRelationAggregateInput;
};
export type MediaItemWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    type_externalId?: Prisma.MediaItemTypeExternalIdCompoundUniqueInput;
    AND?: Prisma.MediaItemWhereInput | Prisma.MediaItemWhereInput[];
    OR?: Prisma.MediaItemWhereInput[];
    NOT?: Prisma.MediaItemWhereInput | Prisma.MediaItemWhereInput[];
    type?: Prisma.EnumMediaTypeFilter<"MediaItem"> | $Enums.MediaType;
    externalId?: Prisma.StringFilter<"MediaItem"> | string;
    title?: Prisma.StringFilter<"MediaItem"> | string;
    description?: Prisma.StringNullableFilter<"MediaItem"> | string | null;
    imageUrl?: Prisma.StringNullableFilter<"MediaItem"> | string | null;
    creator?: Prisma.StringNullableFilter<"MediaItem"> | string | null;
    releaseDate?: Prisma.StringNullableFilter<"MediaItem"> | string | null;
    externalRating?: Prisma.FloatNullableFilter<"MediaItem"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"MediaItem"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MediaItem"> | Date | string;
    reviews?: Prisma.ReviewListRelationFilter;
    shelfEntries?: Prisma.ShelfEntryListRelationFilter;
}, "id" | "type_externalId">;
export type MediaItemOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    externalId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    imageUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    creator?: Prisma.SortOrderInput | Prisma.SortOrder;
    releaseDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    externalRating?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.MediaItemCountOrderByAggregateInput;
    _avg?: Prisma.MediaItemAvgOrderByAggregateInput;
    _max?: Prisma.MediaItemMaxOrderByAggregateInput;
    _min?: Prisma.MediaItemMinOrderByAggregateInput;
    _sum?: Prisma.MediaItemSumOrderByAggregateInput;
};
export type MediaItemScalarWhereWithAggregatesInput = {
    AND?: Prisma.MediaItemScalarWhereWithAggregatesInput | Prisma.MediaItemScalarWhereWithAggregatesInput[];
    OR?: Prisma.MediaItemScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MediaItemScalarWhereWithAggregatesInput | Prisma.MediaItemScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"MediaItem"> | number;
    type?: Prisma.EnumMediaTypeWithAggregatesFilter<"MediaItem"> | $Enums.MediaType;
    externalId?: Prisma.StringWithAggregatesFilter<"MediaItem"> | string;
    title?: Prisma.StringWithAggregatesFilter<"MediaItem"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"MediaItem"> | string | null;
    imageUrl?: Prisma.StringNullableWithAggregatesFilter<"MediaItem"> | string | null;
    creator?: Prisma.StringNullableWithAggregatesFilter<"MediaItem"> | string | null;
    releaseDate?: Prisma.StringNullableWithAggregatesFilter<"MediaItem"> | string | null;
    externalRating?: Prisma.FloatNullableWithAggregatesFilter<"MediaItem"> | number | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"MediaItem"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"MediaItem"> | Date | string;
};
export type MediaItemCreateInput = {
    type: $Enums.MediaType;
    externalId: string;
    title: string;
    description?: string | null;
    imageUrl?: string | null;
    creator?: string | null;
    releaseDate?: string | null;
    externalRating?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    reviews?: Prisma.ReviewCreateNestedManyWithoutMediaItemInput;
    shelfEntries?: Prisma.ShelfEntryCreateNestedManyWithoutMediaItemInput;
};
export type MediaItemUncheckedCreateInput = {
    id?: number;
    type: $Enums.MediaType;
    externalId: string;
    title: string;
    description?: string | null;
    imageUrl?: string | null;
    creator?: string | null;
    releaseDate?: string | null;
    externalRating?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    reviews?: Prisma.ReviewUncheckedCreateNestedManyWithoutMediaItemInput;
    shelfEntries?: Prisma.ShelfEntryUncheckedCreateNestedManyWithoutMediaItemInput;
};
export type MediaItemUpdateInput = {
    type?: Prisma.EnumMediaTypeFieldUpdateOperationsInput | $Enums.MediaType;
    externalId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creator?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    releaseDate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalRating?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviews?: Prisma.ReviewUpdateManyWithoutMediaItemNestedInput;
    shelfEntries?: Prisma.ShelfEntryUpdateManyWithoutMediaItemNestedInput;
};
export type MediaItemUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    type?: Prisma.EnumMediaTypeFieldUpdateOperationsInput | $Enums.MediaType;
    externalId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creator?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    releaseDate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalRating?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviews?: Prisma.ReviewUncheckedUpdateManyWithoutMediaItemNestedInput;
    shelfEntries?: Prisma.ShelfEntryUncheckedUpdateManyWithoutMediaItemNestedInput;
};
export type MediaItemCreateManyInput = {
    id?: number;
    type: $Enums.MediaType;
    externalId: string;
    title: string;
    description?: string | null;
    imageUrl?: string | null;
    creator?: string | null;
    releaseDate?: string | null;
    externalRating?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MediaItemUpdateManyMutationInput = {
    type?: Prisma.EnumMediaTypeFieldUpdateOperationsInput | $Enums.MediaType;
    externalId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creator?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    releaseDate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalRating?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MediaItemUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    type?: Prisma.EnumMediaTypeFieldUpdateOperationsInput | $Enums.MediaType;
    externalId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creator?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    releaseDate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalRating?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MediaItemTypeExternalIdCompoundUniqueInput = {
    type: $Enums.MediaType;
    externalId: string;
};
export type MediaItemCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    externalId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    imageUrl?: Prisma.SortOrder;
    creator?: Prisma.SortOrder;
    releaseDate?: Prisma.SortOrder;
    externalRating?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MediaItemAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    externalRating?: Prisma.SortOrder;
};
export type MediaItemMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    externalId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    imageUrl?: Prisma.SortOrder;
    creator?: Prisma.SortOrder;
    releaseDate?: Prisma.SortOrder;
    externalRating?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MediaItemMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    externalId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    imageUrl?: Prisma.SortOrder;
    creator?: Prisma.SortOrder;
    releaseDate?: Prisma.SortOrder;
    externalRating?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MediaItemSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    externalRating?: Prisma.SortOrder;
};
export type MediaItemScalarRelationFilter = {
    is?: Prisma.MediaItemWhereInput;
    isNot?: Prisma.MediaItemWhereInput;
};
export type EnumMediaTypeFieldUpdateOperationsInput = {
    set?: $Enums.MediaType;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type MediaItemCreateNestedOneWithoutShelfEntriesInput = {
    create?: Prisma.XOR<Prisma.MediaItemCreateWithoutShelfEntriesInput, Prisma.MediaItemUncheckedCreateWithoutShelfEntriesInput>;
    connectOrCreate?: Prisma.MediaItemCreateOrConnectWithoutShelfEntriesInput;
    connect?: Prisma.MediaItemWhereUniqueInput;
};
export type MediaItemUpdateOneRequiredWithoutShelfEntriesNestedInput = {
    create?: Prisma.XOR<Prisma.MediaItemCreateWithoutShelfEntriesInput, Prisma.MediaItemUncheckedCreateWithoutShelfEntriesInput>;
    connectOrCreate?: Prisma.MediaItemCreateOrConnectWithoutShelfEntriesInput;
    upsert?: Prisma.MediaItemUpsertWithoutShelfEntriesInput;
    connect?: Prisma.MediaItemWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaItemUpdateToOneWithWhereWithoutShelfEntriesInput, Prisma.MediaItemUpdateWithoutShelfEntriesInput>, Prisma.MediaItemUncheckedUpdateWithoutShelfEntriesInput>;
};
export type MediaItemCreateNestedOneWithoutReviewsInput = {
    create?: Prisma.XOR<Prisma.MediaItemCreateWithoutReviewsInput, Prisma.MediaItemUncheckedCreateWithoutReviewsInput>;
    connectOrCreate?: Prisma.MediaItemCreateOrConnectWithoutReviewsInput;
    connect?: Prisma.MediaItemWhereUniqueInput;
};
export type MediaItemUpdateOneRequiredWithoutReviewsNestedInput = {
    create?: Prisma.XOR<Prisma.MediaItemCreateWithoutReviewsInput, Prisma.MediaItemUncheckedCreateWithoutReviewsInput>;
    connectOrCreate?: Prisma.MediaItemCreateOrConnectWithoutReviewsInput;
    upsert?: Prisma.MediaItemUpsertWithoutReviewsInput;
    connect?: Prisma.MediaItemWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaItemUpdateToOneWithWhereWithoutReviewsInput, Prisma.MediaItemUpdateWithoutReviewsInput>, Prisma.MediaItemUncheckedUpdateWithoutReviewsInput>;
};
export type MediaItemCreateWithoutShelfEntriesInput = {
    type: $Enums.MediaType;
    externalId: string;
    title: string;
    description?: string | null;
    imageUrl?: string | null;
    creator?: string | null;
    releaseDate?: string | null;
    externalRating?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    reviews?: Prisma.ReviewCreateNestedManyWithoutMediaItemInput;
};
export type MediaItemUncheckedCreateWithoutShelfEntriesInput = {
    id?: number;
    type: $Enums.MediaType;
    externalId: string;
    title: string;
    description?: string | null;
    imageUrl?: string | null;
    creator?: string | null;
    releaseDate?: string | null;
    externalRating?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    reviews?: Prisma.ReviewUncheckedCreateNestedManyWithoutMediaItemInput;
};
export type MediaItemCreateOrConnectWithoutShelfEntriesInput = {
    where: Prisma.MediaItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaItemCreateWithoutShelfEntriesInput, Prisma.MediaItemUncheckedCreateWithoutShelfEntriesInput>;
};
export type MediaItemUpsertWithoutShelfEntriesInput = {
    update: Prisma.XOR<Prisma.MediaItemUpdateWithoutShelfEntriesInput, Prisma.MediaItemUncheckedUpdateWithoutShelfEntriesInput>;
    create: Prisma.XOR<Prisma.MediaItemCreateWithoutShelfEntriesInput, Prisma.MediaItemUncheckedCreateWithoutShelfEntriesInput>;
    where?: Prisma.MediaItemWhereInput;
};
export type MediaItemUpdateToOneWithWhereWithoutShelfEntriesInput = {
    where?: Prisma.MediaItemWhereInput;
    data: Prisma.XOR<Prisma.MediaItemUpdateWithoutShelfEntriesInput, Prisma.MediaItemUncheckedUpdateWithoutShelfEntriesInput>;
};
export type MediaItemUpdateWithoutShelfEntriesInput = {
    type?: Prisma.EnumMediaTypeFieldUpdateOperationsInput | $Enums.MediaType;
    externalId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creator?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    releaseDate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalRating?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviews?: Prisma.ReviewUpdateManyWithoutMediaItemNestedInput;
};
export type MediaItemUncheckedUpdateWithoutShelfEntriesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    type?: Prisma.EnumMediaTypeFieldUpdateOperationsInput | $Enums.MediaType;
    externalId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creator?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    releaseDate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalRating?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviews?: Prisma.ReviewUncheckedUpdateManyWithoutMediaItemNestedInput;
};
export type MediaItemCreateWithoutReviewsInput = {
    type: $Enums.MediaType;
    externalId: string;
    title: string;
    description?: string | null;
    imageUrl?: string | null;
    creator?: string | null;
    releaseDate?: string | null;
    externalRating?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    shelfEntries?: Prisma.ShelfEntryCreateNestedManyWithoutMediaItemInput;
};
export type MediaItemUncheckedCreateWithoutReviewsInput = {
    id?: number;
    type: $Enums.MediaType;
    externalId: string;
    title: string;
    description?: string | null;
    imageUrl?: string | null;
    creator?: string | null;
    releaseDate?: string | null;
    externalRating?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    shelfEntries?: Prisma.ShelfEntryUncheckedCreateNestedManyWithoutMediaItemInput;
};
export type MediaItemCreateOrConnectWithoutReviewsInput = {
    where: Prisma.MediaItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaItemCreateWithoutReviewsInput, Prisma.MediaItemUncheckedCreateWithoutReviewsInput>;
};
export type MediaItemUpsertWithoutReviewsInput = {
    update: Prisma.XOR<Prisma.MediaItemUpdateWithoutReviewsInput, Prisma.MediaItemUncheckedUpdateWithoutReviewsInput>;
    create: Prisma.XOR<Prisma.MediaItemCreateWithoutReviewsInput, Prisma.MediaItemUncheckedCreateWithoutReviewsInput>;
    where?: Prisma.MediaItemWhereInput;
};
export type MediaItemUpdateToOneWithWhereWithoutReviewsInput = {
    where?: Prisma.MediaItemWhereInput;
    data: Prisma.XOR<Prisma.MediaItemUpdateWithoutReviewsInput, Prisma.MediaItemUncheckedUpdateWithoutReviewsInput>;
};
export type MediaItemUpdateWithoutReviewsInput = {
    type?: Prisma.EnumMediaTypeFieldUpdateOperationsInput | $Enums.MediaType;
    externalId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creator?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    releaseDate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalRating?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    shelfEntries?: Prisma.ShelfEntryUpdateManyWithoutMediaItemNestedInput;
};
export type MediaItemUncheckedUpdateWithoutReviewsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    type?: Prisma.EnumMediaTypeFieldUpdateOperationsInput | $Enums.MediaType;
    externalId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creator?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    releaseDate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalRating?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    shelfEntries?: Prisma.ShelfEntryUncheckedUpdateManyWithoutMediaItemNestedInput;
};
export type MediaItemCountOutputType = {
    reviews: number;
    shelfEntries: number;
};
export type MediaItemCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    reviews?: boolean | MediaItemCountOutputTypeCountReviewsArgs;
    shelfEntries?: boolean | MediaItemCountOutputTypeCountShelfEntriesArgs;
};
export type MediaItemCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MediaItemCountOutputTypeSelect<ExtArgs> | null;
};
export type MediaItemCountOutputTypeCountReviewsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReviewWhereInput;
};
export type MediaItemCountOutputTypeCountShelfEntriesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ShelfEntryWhereInput;
};
export type MediaItemSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    externalId?: boolean;
    title?: boolean;
    description?: boolean;
    imageUrl?: boolean;
    creator?: boolean;
    releaseDate?: boolean;
    externalRating?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    reviews?: boolean | Prisma.MediaItem$reviewsArgs<ExtArgs>;
    shelfEntries?: boolean | Prisma.MediaItem$shelfEntriesArgs<ExtArgs>;
    _count?: boolean | Prisma.MediaItemCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mediaItem"]>;
export type MediaItemSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    externalId?: boolean;
    title?: boolean;
    description?: boolean;
    imageUrl?: boolean;
    creator?: boolean;
    releaseDate?: boolean;
    externalRating?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["mediaItem"]>;
export type MediaItemSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    externalId?: boolean;
    title?: boolean;
    description?: boolean;
    imageUrl?: boolean;
    creator?: boolean;
    releaseDate?: boolean;
    externalRating?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["mediaItem"]>;
export type MediaItemSelectScalar = {
    id?: boolean;
    type?: boolean;
    externalId?: boolean;
    title?: boolean;
    description?: boolean;
    imageUrl?: boolean;
    creator?: boolean;
    releaseDate?: boolean;
    externalRating?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type MediaItemOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "type" | "externalId" | "title" | "description" | "imageUrl" | "creator" | "releaseDate" | "externalRating" | "createdAt" | "updatedAt", ExtArgs["result"]["mediaItem"]>;
export type MediaItemInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    reviews?: boolean | Prisma.MediaItem$reviewsArgs<ExtArgs>;
    shelfEntries?: boolean | Prisma.MediaItem$shelfEntriesArgs<ExtArgs>;
    _count?: boolean | Prisma.MediaItemCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MediaItemIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type MediaItemIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $MediaItemPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MediaItem";
    objects: {
        reviews: Prisma.$ReviewPayload<ExtArgs>[];
        shelfEntries: Prisma.$ShelfEntryPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        type: $Enums.MediaType;
        externalId: string;
        title: string;
        description: string | null;
        imageUrl: string | null;
        creator: string | null;
        releaseDate: string | null;
        externalRating: number | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["mediaItem"]>;
    composites: {};
};
export type MediaItemGetPayload<S extends boolean | null | undefined | MediaItemDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MediaItemPayload, S>;
export type MediaItemCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MediaItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MediaItemCountAggregateInputType | true;
};
export interface MediaItemDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MediaItem'];
        meta: {
            name: 'MediaItem';
        };
    };
    findUnique<T extends MediaItemFindUniqueArgs>(args: Prisma.SelectSubset<T, MediaItemFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MediaItemClient<runtime.Types.Result.GetResult<Prisma.$MediaItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MediaItemFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MediaItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MediaItemClient<runtime.Types.Result.GetResult<Prisma.$MediaItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MediaItemFindFirstArgs>(args?: Prisma.SelectSubset<T, MediaItemFindFirstArgs<ExtArgs>>): Prisma.Prisma__MediaItemClient<runtime.Types.Result.GetResult<Prisma.$MediaItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MediaItemFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MediaItemFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MediaItemClient<runtime.Types.Result.GetResult<Prisma.$MediaItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MediaItemFindManyArgs>(args?: Prisma.SelectSubset<T, MediaItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MediaItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MediaItemCreateArgs>(args: Prisma.SelectSubset<T, MediaItemCreateArgs<ExtArgs>>): Prisma.Prisma__MediaItemClient<runtime.Types.Result.GetResult<Prisma.$MediaItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MediaItemCreateManyArgs>(args?: Prisma.SelectSubset<T, MediaItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MediaItemCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MediaItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MediaItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MediaItemDeleteArgs>(args: Prisma.SelectSubset<T, MediaItemDeleteArgs<ExtArgs>>): Prisma.Prisma__MediaItemClient<runtime.Types.Result.GetResult<Prisma.$MediaItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MediaItemUpdateArgs>(args: Prisma.SelectSubset<T, MediaItemUpdateArgs<ExtArgs>>): Prisma.Prisma__MediaItemClient<runtime.Types.Result.GetResult<Prisma.$MediaItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MediaItemDeleteManyArgs>(args?: Prisma.SelectSubset<T, MediaItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MediaItemUpdateManyArgs>(args: Prisma.SelectSubset<T, MediaItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MediaItemUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MediaItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MediaItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MediaItemUpsertArgs>(args: Prisma.SelectSubset<T, MediaItemUpsertArgs<ExtArgs>>): Prisma.Prisma__MediaItemClient<runtime.Types.Result.GetResult<Prisma.$MediaItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MediaItemCountArgs>(args?: Prisma.Subset<T, MediaItemCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MediaItemCountAggregateOutputType> : number>;
    aggregate<T extends MediaItemAggregateArgs>(args: Prisma.Subset<T, MediaItemAggregateArgs>): Prisma.PrismaPromise<GetMediaItemAggregateType<T>>;
    groupBy<T extends MediaItemGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MediaItemGroupByArgs['orderBy'];
    } : {
        orderBy?: MediaItemGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MediaItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMediaItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MediaItemFieldRefs;
}
export interface Prisma__MediaItemClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    reviews<T extends Prisma.MediaItem$reviewsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaItem$reviewsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReviewPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    shelfEntries<T extends Prisma.MediaItem$shelfEntriesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaItem$shelfEntriesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ShelfEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MediaItemFieldRefs {
    readonly id: Prisma.FieldRef<"MediaItem", 'Int'>;
    readonly type: Prisma.FieldRef<"MediaItem", 'MediaType'>;
    readonly externalId: Prisma.FieldRef<"MediaItem", 'String'>;
    readonly title: Prisma.FieldRef<"MediaItem", 'String'>;
    readonly description: Prisma.FieldRef<"MediaItem", 'String'>;
    readonly imageUrl: Prisma.FieldRef<"MediaItem", 'String'>;
    readonly creator: Prisma.FieldRef<"MediaItem", 'String'>;
    readonly releaseDate: Prisma.FieldRef<"MediaItem", 'String'>;
    readonly externalRating: Prisma.FieldRef<"MediaItem", 'Float'>;
    readonly createdAt: Prisma.FieldRef<"MediaItem", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"MediaItem", 'DateTime'>;
}
export type MediaItemFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MediaItemSelect<ExtArgs> | null;
    omit?: Prisma.MediaItemOmit<ExtArgs> | null;
    include?: Prisma.MediaItemInclude<ExtArgs> | null;
    where: Prisma.MediaItemWhereUniqueInput;
};
export type MediaItemFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MediaItemSelect<ExtArgs> | null;
    omit?: Prisma.MediaItemOmit<ExtArgs> | null;
    include?: Prisma.MediaItemInclude<ExtArgs> | null;
    where: Prisma.MediaItemWhereUniqueInput;
};
export type MediaItemFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MediaItemSelect<ExtArgs> | null;
    omit?: Prisma.MediaItemOmit<ExtArgs> | null;
    include?: Prisma.MediaItemInclude<ExtArgs> | null;
    where?: Prisma.MediaItemWhereInput;
    orderBy?: Prisma.MediaItemOrderByWithRelationInput | Prisma.MediaItemOrderByWithRelationInput[];
    cursor?: Prisma.MediaItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MediaItemScalarFieldEnum | Prisma.MediaItemScalarFieldEnum[];
};
export type MediaItemFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MediaItemSelect<ExtArgs> | null;
    omit?: Prisma.MediaItemOmit<ExtArgs> | null;
    include?: Prisma.MediaItemInclude<ExtArgs> | null;
    where?: Prisma.MediaItemWhereInput;
    orderBy?: Prisma.MediaItemOrderByWithRelationInput | Prisma.MediaItemOrderByWithRelationInput[];
    cursor?: Prisma.MediaItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MediaItemScalarFieldEnum | Prisma.MediaItemScalarFieldEnum[];
};
export type MediaItemFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MediaItemSelect<ExtArgs> | null;
    omit?: Prisma.MediaItemOmit<ExtArgs> | null;
    include?: Prisma.MediaItemInclude<ExtArgs> | null;
    where?: Prisma.MediaItemWhereInput;
    orderBy?: Prisma.MediaItemOrderByWithRelationInput | Prisma.MediaItemOrderByWithRelationInput[];
    cursor?: Prisma.MediaItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MediaItemScalarFieldEnum | Prisma.MediaItemScalarFieldEnum[];
};
export type MediaItemCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MediaItemSelect<ExtArgs> | null;
    omit?: Prisma.MediaItemOmit<ExtArgs> | null;
    include?: Prisma.MediaItemInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MediaItemCreateInput, Prisma.MediaItemUncheckedCreateInput>;
};
export type MediaItemCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MediaItemCreateManyInput | Prisma.MediaItemCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MediaItemCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MediaItemSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MediaItemOmit<ExtArgs> | null;
    data: Prisma.MediaItemCreateManyInput | Prisma.MediaItemCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MediaItemUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MediaItemSelect<ExtArgs> | null;
    omit?: Prisma.MediaItemOmit<ExtArgs> | null;
    include?: Prisma.MediaItemInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MediaItemUpdateInput, Prisma.MediaItemUncheckedUpdateInput>;
    where: Prisma.MediaItemWhereUniqueInput;
};
export type MediaItemUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MediaItemUpdateManyMutationInput, Prisma.MediaItemUncheckedUpdateManyInput>;
    where?: Prisma.MediaItemWhereInput;
    limit?: number;
};
export type MediaItemUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MediaItemSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MediaItemOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MediaItemUpdateManyMutationInput, Prisma.MediaItemUncheckedUpdateManyInput>;
    where?: Prisma.MediaItemWhereInput;
    limit?: number;
};
export type MediaItemUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MediaItemSelect<ExtArgs> | null;
    omit?: Prisma.MediaItemOmit<ExtArgs> | null;
    include?: Prisma.MediaItemInclude<ExtArgs> | null;
    where: Prisma.MediaItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaItemCreateInput, Prisma.MediaItemUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MediaItemUpdateInput, Prisma.MediaItemUncheckedUpdateInput>;
};
export type MediaItemDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MediaItemSelect<ExtArgs> | null;
    omit?: Prisma.MediaItemOmit<ExtArgs> | null;
    include?: Prisma.MediaItemInclude<ExtArgs> | null;
    where: Prisma.MediaItemWhereUniqueInput;
};
export type MediaItemDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MediaItemWhereInput;
    limit?: number;
};
export type MediaItem$reviewsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReviewSelect<ExtArgs> | null;
    omit?: Prisma.ReviewOmit<ExtArgs> | null;
    include?: Prisma.ReviewInclude<ExtArgs> | null;
    where?: Prisma.ReviewWhereInput;
    orderBy?: Prisma.ReviewOrderByWithRelationInput | Prisma.ReviewOrderByWithRelationInput[];
    cursor?: Prisma.ReviewWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReviewScalarFieldEnum | Prisma.ReviewScalarFieldEnum[];
};
export type MediaItem$shelfEntriesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MediaItemDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MediaItemSelect<ExtArgs> | null;
    omit?: Prisma.MediaItemOmit<ExtArgs> | null;
    include?: Prisma.MediaItemInclude<ExtArgs> | null;
};
