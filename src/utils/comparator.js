const descendingComparator = (a, b, orderBy) => {
    const getCol = ({ id }) => id === orderBy

    const getVal = (row) => row.cols.find(getCol).val

    const valA = getVal(a)
    const valB = getVal(b)

    if (valB < valA) return -1
    if (valB > valA) return 1

    return 0
}

export const getComparator = (order, orderBy) => {
    return order === "desc" ? (a, b) => descendingComparator(a, b, orderBy) : (a, b) => -descendingComparator(a, b, orderBy)
}
