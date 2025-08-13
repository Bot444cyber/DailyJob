async function GetPaginatedResult(
  model: any,
  page: number = 1,
  pageSize: number = 10,
  where: any = {},
) {
  const skip = (page - 1) * pageSize;

  const [data, total] = await Promise.all([
    model.findMany({
      skip,
      take: pageSize,
      where,
    }),
    model.count({ where })
  ]);
 
  const totalPages = Math.ceil(total / pageSize);
 
  return {
    data,
    pagination: {
      currentPage: page,
      pageSize,
      totalItems: total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1
    }
  };
}

export default GetPaginatedResult;
