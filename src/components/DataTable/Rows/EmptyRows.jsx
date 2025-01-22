import { TableCell, TableRow } from "@mui/material"
import { memo } from "react"
import { colsRowsNumType } from "../tableTypes"

const EmptyRows = ({ rows, cols }) => {
    // 69.5 is a magic number, but finding how to calculate it based on the theme values, takes too much time
    return (
        <TableRow
            sx={{
                height: 69.5 * rows,
            }}
        >
            <TableCell colSpan={cols} />
        </TableRow>
    )
}

EmptyRows.propTypes = colsRowsNumType

export default memo(EmptyRows)
