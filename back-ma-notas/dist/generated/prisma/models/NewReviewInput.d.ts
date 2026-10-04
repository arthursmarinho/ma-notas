import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type NewReviewInputModel = runtime.Types.Result.DefaultSelection<Prisma.$NewReviewInputPayload>;
export type AggregateNewReviewInput = {
    _count: NewReviewInputCountAggregateOutputType | null;
    _avg: NewReviewInputAvgAggregateOutputType | null;
    _sum: NewReviewInputSumAggregateOutputType | null;
    _min: NewReviewInputMinAggregateOutputType | null;
    _max: NewReviewInputMaxAggregateOutputType | null;
};
export type NewReviewInputAvgAggregateOutputType = {
    id: number | null;
    score: number | null;
};
export type NewReviewInputSumAggregateOutputType = {
    id: number | null;
    score: number | null;
};
export type NewReviewInputMinAggregateOutputType = {
    id: number | null;
    title: string | null;
    score: number | null;
    review: string | null;
};
export type NewReviewInputMaxAggregateOutputType = {
    id: number | null;
    title: string | null;
    score: number | null;
    review: string | null;
};
export type NewReviewInputCountAggregateOutputType = {
    id: number;
    title: number;
    score: number;
    review: number;
    _all: number;
};
export type NewReviewInputAvgAggregateInputType = {
    id?: true;
    score?: true;
};
export type NewReviewInputSumAggregateInputType = {
    id?: true;
    score?: true;
};
export type NewReviewInputMinAggregateInputType = {
    id?: true;
    title?: true;
    score?: true;
    review?: true;
};
export type NewReviewInputMaxAggregateInputType = {
    id?: true;
    title?: true;
    score?: true;
    review?: true;
};
export type NewReviewInputCountAggregateInputType = {
    id?: true;
    title?: true;
    score?: true;
    review?: true;
    _all?: true;
};
export type NewReviewInputAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NewReviewInputWhereInput;
    orderBy?: Prisma.NewReviewInputOrderByWithRelationInput | Prisma.NewReviewInputOrderByWithRelationInput[];
    cursor?: Prisma.NewReviewInputWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | NewReviewInputCountAggregateInputType;
    _avg?: NewReviewInputAvgAggregateInputType;
    _sum?: NewReviewInputSumAggregateInputType;
    _min?: NewReviewInputMinAggregateInputType;
    _max?: NewReviewInputMaxAggregateInputType;
};
export type GetNewReviewInputAggregateType<T extends NewReviewInputAggregateArgs> = {
    [P in keyof T & keyof AggregateNewReviewInput]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateNewReviewInput[P]> : Prisma.GetScalarType<T[P], AggregateNewReviewInput[P]>;
};
export type NewReviewInputGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NewReviewInputWhereInput;
    orderBy?: Prisma.NewReviewInputOrderByWithAggregationInput | Prisma.NewReviewInputOrderByWithAggregationInput[];
    by: Prisma.NewReviewInputScalarFieldEnum[] | Prisma.NewReviewInputScalarFieldEnum;
    having?: Prisma.NewReviewInputScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: NewReviewInputCountAggregateInputType | true;
    _avg?: NewReviewInputAvgAggregateInputType;
    _sum?: NewReviewInputSumAggregateInputType;
    _min?: NewReviewInputMinAggregateInputType;
    _max?: NewReviewInputMaxAggregateInputType;
};
export type NewReviewInputGroupByOutputType = {
    id: number;
    title: string;
    score: number;
    review: string;
    _count: NewReviewInputCountAggregateOutputType | null;
    _avg: NewReviewInputAvgAggregateOutputType | null;
    _sum: NewReviewInputSumAggregateOutputType | null;
    _min: NewReviewInputMinAggregateOutputType | null;
    _max: NewReviewInputMaxAggregateOutputType | null;
};
export type GetNewReviewInputGroupByPayload<T extends NewReviewInputGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<NewReviewInputGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof NewReviewInputGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], NewReviewInputGroupByOutputType[P]> : Prisma.GetScalarType<T[P], NewReviewInputGroupByOutputType[P]>;
}>>;
export type NewReviewInputWhereInput = {
    AND?: Prisma.NewReviewInputWhereInput | Prisma.NewReviewInputWhereInput[];
    OR?: Prisma.NewReviewInputWhereInput[];
    NOT?: Prisma.NewReviewInputWhereInput | Prisma.NewReviewInputWhereInput[];
    id?: Prisma.IntFilter<"NewReviewInput"> | number;
    title?: Prisma.StringFilter<"NewReviewInput"> | string;
    score?: Prisma.IntFilter<"NewReviewInput"> | number;
    review?: Prisma.StringFilter<"NewReviewInput"> | string;
};
export type NewReviewInputOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    review?: Prisma.SortOrder;
};
export type NewReviewInputWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.NewReviewInputWhereInput | Prisma.NewReviewInputWhereInput[];
    OR?: Prisma.NewReviewInputWhereInput[];
    NOT?: Prisma.NewReviewInputWhereInput | Prisma.NewReviewInputWhereInput[];
    title?: Prisma.StringFilter<"NewReviewInput"> | string;
    score?: Prisma.IntFilter<"NewReviewInput"> | number;
    review?: Prisma.StringFilter<"NewReviewInput"> | string;
}, "id">;
export type NewReviewInputOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    review?: Prisma.SortOrder;
    _count?: Prisma.NewReviewInputCountOrderByAggregateInput;
    _avg?: Prisma.NewReviewInputAvgOrderByAggregateInput;
    _max?: Prisma.NewReviewInputMaxOrderByAggregateInput;
    _min?: Prisma.NewReviewInputMinOrderByAggregateInput;
    _sum?: Prisma.NewReviewInputSumOrderByAggregateInput;
};
export type NewReviewInputScalarWhereWithAggregatesInput = {
    AND?: Prisma.NewReviewInputScalarWhereWithAggregatesInput | Prisma.NewReviewInputScalarWhereWithAggregatesInput[];
    OR?: Prisma.NewReviewInputScalarWhereWithAggregatesInput[];
    NOT?: Prisma.NewReviewInputScalarWhereWithAggregatesInput | Prisma.NewReviewInputScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"NewReviewInput"> | number;
    title?: Prisma.StringWithAggregatesFilter<"NewReviewInput"> | string;
    score?: Prisma.IntWithAggregatesFilter<"NewReviewInput"> | number;
    review?: Prisma.StringWithAggregatesFilter<"NewReviewInput"> | string;
};
export type NewReviewInputCreateInput = {
    title: string;
    score: number;
    review: string;
};
export type NewReviewInputUncheckedCreateInput = {
    id?: number;
    title: string;
    score: number;
    review: string;
};
export type NewReviewInputUpdateInput = {
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.IntFieldUpdateOperationsInput | number;
    review?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type NewReviewInputUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.IntFieldUpdateOperationsInput | number;
    review?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type NewReviewInputCreateManyInput = {
    id?: number;
    title: string;
    score: number;
    review: string;
};
export type NewReviewInputUpdateManyMutationInput = {
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.IntFieldUpdateOperationsInput | number;
    review?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type NewReviewInputUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.IntFieldUpdateOperationsInput | number;
    review?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type NewReviewInputCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    review?: Prisma.SortOrder;
};
export type NewReviewInputAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
};
export type NewReviewInputMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    review?: Prisma.SortOrder;
};
export type NewReviewInputMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    review?: Prisma.SortOrder;
};
export type NewReviewInputSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type NewReviewInputSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    score?: boolean;
    review?: boolean;
}, ExtArgs["result"]["newReviewInput"]>;
export type NewReviewInputSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    score?: boolean;
    review?: boolean;
}, ExtArgs["result"]["newReviewInput"]>;
export type NewReviewInputSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    score?: boolean;
    review?: boolean;
}, ExtArgs["result"]["newReviewInput"]>;
export type NewReviewInputSelectScalar = {
    id?: boolean;
    title?: boolean;
    score?: boolean;
    review?: boolean;
};
export type NewReviewInputOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "title" | "score" | "review", ExtArgs["result"]["newReviewInput"]>;
export type $NewReviewInputPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "NewReviewInput";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        title: string;
        score: number;
        review: string;
    }, ExtArgs["result"]["newReviewInput"]>;
    composites: {};
};
export type NewReviewInputGetPayload<S extends boolean | null | undefined | NewReviewInputDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$NewReviewInputPayload, S>;
export type NewReviewInputCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<NewReviewInputFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: NewReviewInputCountAggregateInputType | true;
};
export interface NewReviewInputDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['NewReviewInput'];
        meta: {
            name: 'NewReviewInput';
        };
    };
    findUnique<T extends NewReviewInputFindUniqueArgs>(args: Prisma.SelectSubset<T, NewReviewInputFindUniqueArgs<ExtArgs>>): Prisma.Prisma__NewReviewInputClient<runtime.Types.Result.GetResult<Prisma.$NewReviewInputPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends NewReviewInputFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, NewReviewInputFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__NewReviewInputClient<runtime.Types.Result.GetResult<Prisma.$NewReviewInputPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends NewReviewInputFindFirstArgs>(args?: Prisma.SelectSubset<T, NewReviewInputFindFirstArgs<ExtArgs>>): Prisma.Prisma__NewReviewInputClient<runtime.Types.Result.GetResult<Prisma.$NewReviewInputPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends NewReviewInputFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, NewReviewInputFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__NewReviewInputClient<runtime.Types.Result.GetResult<Prisma.$NewReviewInputPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends NewReviewInputFindManyArgs>(args?: Prisma.SelectSubset<T, NewReviewInputFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NewReviewInputPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends NewReviewInputCreateArgs>(args: Prisma.SelectSubset<T, NewReviewInputCreateArgs<ExtArgs>>): Prisma.Prisma__NewReviewInputClient<runtime.Types.Result.GetResult<Prisma.$NewReviewInputPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends NewReviewInputCreateManyArgs>(args?: Prisma.SelectSubset<T, NewReviewInputCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends NewReviewInputCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, NewReviewInputCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NewReviewInputPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends NewReviewInputDeleteArgs>(args: Prisma.SelectSubset<T, NewReviewInputDeleteArgs<ExtArgs>>): Prisma.Prisma__NewReviewInputClient<runtime.Types.Result.GetResult<Prisma.$NewReviewInputPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends NewReviewInputUpdateArgs>(args: Prisma.SelectSubset<T, NewReviewInputUpdateArgs<ExtArgs>>): Prisma.Prisma__NewReviewInputClient<runtime.Types.Result.GetResult<Prisma.$NewReviewInputPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends NewReviewInputDeleteManyArgs>(args?: Prisma.SelectSubset<T, NewReviewInputDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends NewReviewInputUpdateManyArgs>(args: Prisma.SelectSubset<T, NewReviewInputUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends NewReviewInputUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, NewReviewInputUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NewReviewInputPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends NewReviewInputUpsertArgs>(args: Prisma.SelectSubset<T, NewReviewInputUpsertArgs<ExtArgs>>): Prisma.Prisma__NewReviewInputClient<runtime.Types.Result.GetResult<Prisma.$NewReviewInputPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends NewReviewInputCountArgs>(args?: Prisma.Subset<T, NewReviewInputCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], NewReviewInputCountAggregateOutputType> : number>;
    aggregate<T extends NewReviewInputAggregateArgs>(args: Prisma.Subset<T, NewReviewInputAggregateArgs>): Prisma.PrismaPromise<GetNewReviewInputAggregateType<T>>;
    groupBy<T extends NewReviewInputGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: NewReviewInputGroupByArgs['orderBy'];
    } : {
        orderBy?: NewReviewInputGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, NewReviewInputGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNewReviewInputGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: NewReviewInputFieldRefs;
}
export interface Prisma__NewReviewInputClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface NewReviewInputFieldRefs {
    readonly id: Prisma.FieldRef<"NewReviewInput", 'Int'>;
    readonly title: Prisma.FieldRef<"NewReviewInput", 'String'>;
    readonly score: Prisma.FieldRef<"NewReviewInput", 'Int'>;
    readonly review: Prisma.FieldRef<"NewReviewInput", 'String'>;
}
export type NewReviewInputFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewReviewInputSelect<ExtArgs> | null;
    omit?: Prisma.NewReviewInputOmit<ExtArgs> | null;
    where: Prisma.NewReviewInputWhereUniqueInput;
};
export type NewReviewInputFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewReviewInputSelect<ExtArgs> | null;
    omit?: Prisma.NewReviewInputOmit<ExtArgs> | null;
    where: Prisma.NewReviewInputWhereUniqueInput;
};
export type NewReviewInputFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewReviewInputSelect<ExtArgs> | null;
    omit?: Prisma.NewReviewInputOmit<ExtArgs> | null;
    where?: Prisma.NewReviewInputWhereInput;
    orderBy?: Prisma.NewReviewInputOrderByWithRelationInput | Prisma.NewReviewInputOrderByWithRelationInput[];
    cursor?: Prisma.NewReviewInputWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NewReviewInputScalarFieldEnum | Prisma.NewReviewInputScalarFieldEnum[];
};
export type NewReviewInputFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewReviewInputSelect<ExtArgs> | null;
    omit?: Prisma.NewReviewInputOmit<ExtArgs> | null;
    where?: Prisma.NewReviewInputWhereInput;
    orderBy?: Prisma.NewReviewInputOrderByWithRelationInput | Prisma.NewReviewInputOrderByWithRelationInput[];
    cursor?: Prisma.NewReviewInputWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NewReviewInputScalarFieldEnum | Prisma.NewReviewInputScalarFieldEnum[];
};
export type NewReviewInputFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewReviewInputSelect<ExtArgs> | null;
    omit?: Prisma.NewReviewInputOmit<ExtArgs> | null;
    where?: Prisma.NewReviewInputWhereInput;
    orderBy?: Prisma.NewReviewInputOrderByWithRelationInput | Prisma.NewReviewInputOrderByWithRelationInput[];
    cursor?: Prisma.NewReviewInputWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NewReviewInputScalarFieldEnum | Prisma.NewReviewInputScalarFieldEnum[];
};
export type NewReviewInputCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewReviewInputSelect<ExtArgs> | null;
    omit?: Prisma.NewReviewInputOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.NewReviewInputCreateInput, Prisma.NewReviewInputUncheckedCreateInput>;
};
export type NewReviewInputCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.NewReviewInputCreateManyInput | Prisma.NewReviewInputCreateManyInput[];
    skipDuplicates?: boolean;
};
export type NewReviewInputCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewReviewInputSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.NewReviewInputOmit<ExtArgs> | null;
    data: Prisma.NewReviewInputCreateManyInput | Prisma.NewReviewInputCreateManyInput[];
    skipDuplicates?: boolean;
};
export type NewReviewInputUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewReviewInputSelect<ExtArgs> | null;
    omit?: Prisma.NewReviewInputOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.NewReviewInputUpdateInput, Prisma.NewReviewInputUncheckedUpdateInput>;
    where: Prisma.NewReviewInputWhereUniqueInput;
};
export type NewReviewInputUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.NewReviewInputUpdateManyMutationInput, Prisma.NewReviewInputUncheckedUpdateManyInput>;
    where?: Prisma.NewReviewInputWhereInput;
    limit?: number;
};
export type NewReviewInputUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewReviewInputSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.NewReviewInputOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.NewReviewInputUpdateManyMutationInput, Prisma.NewReviewInputUncheckedUpdateManyInput>;
    where?: Prisma.NewReviewInputWhereInput;
    limit?: number;
};
export type NewReviewInputUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewReviewInputSelect<ExtArgs> | null;
    omit?: Prisma.NewReviewInputOmit<ExtArgs> | null;
    where: Prisma.NewReviewInputWhereUniqueInput;
    create: Prisma.XOR<Prisma.NewReviewInputCreateInput, Prisma.NewReviewInputUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.NewReviewInputUpdateInput, Prisma.NewReviewInputUncheckedUpdateInput>;
};
export type NewReviewInputDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewReviewInputSelect<ExtArgs> | null;
    omit?: Prisma.NewReviewInputOmit<ExtArgs> | null;
    where: Prisma.NewReviewInputWhereUniqueInput;
};
export type NewReviewInputDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NewReviewInputWhereInput;
    limit?: number;
};
export type NewReviewInputDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewReviewInputSelect<ExtArgs> | null;
    omit?: Prisma.NewReviewInputOmit<ExtArgs> | null;
};
