import { Skeleton, TableHead } from "@mui/material"
import Box from "@mui/material/Box"
import Paper from "@mui/material/Paper"
import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableContainer from "@mui/material/TableContainer"
import TableRow from "@mui/material/TableRow"
import { memo } from "react"
import { TableCell } from "../../theme"
import { colsRowsNumType } from "./tableTypes"

/**
 * SkeletonTable is a React component that renders a skeleton loading state
 * for a table with a specified number of columns and rows. It is used to
 * display placeholders while data is being fetched or processed.
 *
 * @component
 * @example
 * // Example usage of SkeletonTable with custom rows and columns
 * <SkeletonTable cols={3} rows={4} />
 *
 * @param {Object} props - The component's props.
 * @param {number} [props.cols=5] - The number of columns in the table. Defaults to 5.
 * @param {number} [props.rows=5] - The number of rows in the table. Defaults to 5.
 *
 * @returns {JSX.Element} The rendered SkeletonTable component.
 */
const SkeletonTable = ({ cols = 5, rows = 5 }) => {
    const getColumns = (num) => Array.from({ length: num }).map((_, index) => ({ id: index }))

    const header = getColumns(cols)

    const bodyRows = Array.from({ length: rows }).map((_, index) => {
        return {
            id: index,
            cols: getColumns(cols),
        }
    })

    return (
        <Box sx={{ width: "100%" }}>
            <Paper sx={{ width: "100%", mb: 2 }}>
                <TableContainer>
                    <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle">
                        <TableHead>
                            <TableRow>
                                {header.map(({ id }) => (
                                    <TableCell key={id}>
                                        <Skeleton variant="rectangular" width={50} height={10} />
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {bodyRows.map((row) => {
                                return (
                                    <TableRow key={row.id}>
                                        {row.cols.map(({ id }) => {
                                            return (
                                                <TableCell key={id} align="center">
                                                    <Skeleton variant="rectangular" width={50} height={30} />
                                                </TableCell>
                                            )
                                        })}
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
        </Box>
    )
}

SkeletonTable.propTypes = colsRowsNumType

export default memo(SkeletonTable)
