import Box from "@mui/material/Box"
import Paper from "@mui/material/Paper"
import Table from "@mui/material/Table"
import TableContainer from "@mui/material/TableContainer"
import { memo, useCallback, useEffect, useMemo, useState } from "react"
import { getComparator } from "../../utils/comparator"
import EnhancedTableBody from "./EnhancedTableBody"
import EnhancedTableHead from "./EnhancedTableHead"
import EnhancedTablePagination from "./EnhancedTablePagination"
import SkeletonTable from "./SkeletonTable"
import { EnhancedTableType } from "./TableTypes"

/**
 * EnhancedTable is a customizable table component with sorting, pagination, and skeleton loading support.
 *
 * @component
 *
 * @param {Object[]} headCells - Array of objects defining the table headers. Each object should have `id`, `label`, and optional align property - example homeTableFormatter
 * @param {Object[]} rows - Array of objects representing the table data. Each can have an optional CellComponent - example homeTableFormatter
 * @param {function} onRowSelect - Callback function triggered when a row is selected. Receives the row ID as an argument.
 * @param {string} [defaultSortColumn="matchScore"] - The default column to sort by.
 * @param {string} [defaultOrder="desc"] - The default sort order, either "asc" or "desc".
 * @param {number} [defaultRowsPerPage=5] - The default number of rows per page.
 * @param {boolean} [allResults=false] - If `true`, disables pagination and shows all rows.
 * @param {boolean} [loading=false] - If `true`, displays a skeleton loader instead of the table content.
 * @param {Object} [skeleton] - Configuration for the skeleton loader.
 * @param {number} [skeleton.cols=9] - Number of columns for the skeleton loader.
 * @param {number} [skeleton.rows=5] - Number of rows for the skeleton loader.
 *
 * @returns {JSX.Element|null} A React component rendering the enhanced table or a skeleton loader.
 *
 * @example
 * const headCells = [
 *   { id: 'name', label: 'Name' },
 *   { id: 'age', label: 'Age' },
 * ];
 * const rows = [
 *   { id: 1, name: 'John Doe', age: 30 },
 *   { id: 2, name: 'Jane Doe', age: 25 },
 * ];
 *
 * <EnhancedTable
 *   headCells={headCells}
 *   rows={rows}
 *   onRowSelect={(id) => console.log(`Row selected: ${id}`)}
 *   defaultSortColumn="name"
 *   defaultOrder="asc"
 *   defaultRowsPerPage={10}
 *   allResults={false}
 *   loading={false}
 *   skeleton={{ cols: 3, rows: 4 }}
 * />
 */
const EnhancedTable = ({
    headCells,
    rows,
    onRowSelect,
    defaultSortColumn = "symbol",
    defaultOrder = "desc",
    defaultRowsPerPage = 5,
    allResults = false,
    loading = false,
    skeleton,
}) => {
    const [order, setOrder] = useState(defaultOrder)
    const [orderBy, setOrderBy] = useState(defaultSortColumn)
    const [selected, setSelected] = useState([])
    const [page, setPage] = useState(0)

    const rowsPerPageDefVal = useMemo(() => {
        if (!rows || !allResults) return defaultRowsPerPage
        return rows.length
    }, [allResults, defaultRowsPerPage, rows])

    const [rowsPerPage, setRowsPerPage] = useState(rowsPerPageDefVal)

    const handleRequestSort = useCallback(
        (event, property) => {
            const isAsc = orderBy === property && order === "asc"
            setOrder(isAsc ? "desc" : "asc")
            setOrderBy(property)
        },
        [order, orderBy],
    )

    const handleRowSelect = useCallback((event, id) => {
        setSelected((prev) => {
            const hasIndex = prev.includes(id)
            return !hasIndex ? [...prev, id] : prev.filter((inId) => inId !== id)
        })
    }, [])

    useEffect(() => {
        onRowSelect(selected)
    }, [onRowSelect, selected])

    const handleChangePage = useCallback((event, newPage) => {
        setPage(newPage)
    }, [])

    const handleChangeRowsPerPage = useCallback((event) => {
        setRowsPerPage(parseInt(event.target.value, 10))
        setPage(0)
    }, [])

    // Avoid a layout jump when reaching the last page with empty rows.
    const emptyRows = useMemo(() => {
        if (!rows) return 0
        return page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0
    }, [page, rows, rowsPerPage])

    const visibleRows = useMemo(() => {
        if (!rows) return 0
        return [...rows].sort(getComparator(order, orderBy)).slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
    }, [rows, order, orderBy, page, rowsPerPage])

    if ((!headCells || !rows) && !loading) {
        return null
    }

    if ((!headCells || !rows) && loading) {
        const tempCols = skeleton ? skeleton.cols : 9
        const tempRows = skeleton ? skeleton.rows : 5

        return skeleton ? <SkeletonTable cols={tempCols} rows={tempRows} /> : null
    }

    return (
        <Box sx={{ width: "100%" }}>
            <Paper sx={{ width: "100%", mb: 2 }}>
                <TableContainer>
                    <Table>
                        <EnhancedTableHead headCells={headCells} order={order} orderBy={orderBy} onRequestSort={handleRequestSort} />
                        <EnhancedTableBody
                            numberOfCols={headCells.length}
                            loading={loading}
                            handleRowSelect={handleRowSelect}
                            selected={selected}
                            visibleRows={visibleRows}
                            emptyRows={emptyRows}
                        />
                    </Table>
                </TableContainer>
                {!allResults && (
                    <EnhancedTablePagination
                        rowsCount={rows.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        handleChangePage={handleChangePage}
                        handleChangeRowsPerPage={handleChangeRowsPerPage}
                    />
                )}
            </Paper>
        </Box>
    )
}

EnhancedTable.propTypes = EnhancedTableType

export default memo(EnhancedTable)
