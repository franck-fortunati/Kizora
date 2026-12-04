export const paginate = (items, requestedPage = 1, itemsPerPage = 8) => {
    const pageNumber = Number(requestedPage);
    const totalItems = items.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

    let currentPage = Number.isSafeInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;

    if (currentPage > totalPages) {
        currentPage = totalPages;
    };

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    return {
        items: items.slice(startIndex, endIndex),
        currentPage: currentPage,
        totalPages: totalPages,
        totalItems: totalItems,
        itemsPerPage: itemsPerPage
    };
};