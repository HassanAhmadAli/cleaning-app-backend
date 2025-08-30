import { Model } from "mongoose";

interface PaginationOptions {
    model: Model<any>;
    filter?: object;
    page?: number;
    limit?: number;
    populate?: string;
    selPopulate?: string;
    sort?: string;
    select?: string | string[]
}

export const paginate = async ({
    model,
    filter = {},
    page = 1,
    limit = 10,
    populate,
    selPopulate,
    sort = '-createdAt',
    select
}: PaginationOptions) => {
    const skip = (page - 1) * limit;
    const query = model.find(filter).skip(skip).limit(limit).sort(sort);
    if (select) {
        query.select(select)
    }

    if (populate) {
        selPopulate
            ? query.populate(populate, selPopulate)
            : query.populate(populate);
    }

    const [data, total] = await Promise.all([
        query.exec(),
        model.countDocuments(filter),
    ]);

    const pages = Math.ceil(total / limit);

    return {
        data,
        total,
        page,
        pages,
        hasNextPage: page < pages,
        hasPrevPage: page > 1,
        nextPage: page < pages ? page + 1 : null,
        prevPage: page > 1 ? page - 1 : null,
    };
};