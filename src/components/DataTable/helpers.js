import { getComparator } from "../../utils/comparator"

export const getEmptyRows = (page, rows, rowsPerPage) => {
    if (!rows) return 0
    return page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0
}

export const getVisibleRows = (rows, order, orderBy, page, rowsPerPage) => {
    if (!rows) return 0
    return [...rows].sort(getComparator(order, orderBy)).slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
}

export const getDefaultRowsPerPage = (allResults, defaultRowsPerPage, rows) => {
    if (!rows || !allResults) return defaultRowsPerPage
    return rows.length
}
