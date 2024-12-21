import { LinearProgress, TableCell, TableRow } from "@mui/material"
import PropTypes from "prop-types"
import { memo } from "react"

const LoaderRow = ({ numberOfCols, active }) => {
    return (
        <TableRow>
            <TableCell colSpan={numberOfCols} sx={{ padding: 0 }}>
                {active && <LinearProgress />}
            </TableCell>
        </TableRow>
    )
}

LoaderRow.propTypes = {
    numberOfCols: PropTypes.number,
    active: PropTypes.bool,
}

export default memo(LoaderRow)
