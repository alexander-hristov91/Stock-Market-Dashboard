import { TableCell, TableRow, Typography } from "@mui/material"
import { memo } from "react"
import { colsRowsNumType } from "../tableTypes"

const NoDataRow = ({ rows, cols }) => {
    // 69.5 is a magic number, but finding how to calculate it based on the theme values, takes too much time
    return (
        <TableRow
            sx={{
                height: 69.5 * rows,
            }}
        >
            <TableCell colSpan={cols} align="center">
                <Typography variant="h4">No Data Found</Typography>
            </TableCell>
        </TableRow>
    )
}

NoDataRow.propTypes = colsRowsNumType

export default memo(NoDataRow)
