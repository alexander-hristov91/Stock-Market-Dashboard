import { Button, TableCell } from "@mui/material"
import PropTypes from "prop-types"
import { memo } from "react"
import { rowCellType } from "../TableTypes"

const ActionCell = ({ cell, isItemSelected }) => {
    return (
        <TableCell>
            <Button variant={isItemSelected ? "contained" : "outlined"} type="button" fullWidth>
                {cell.val}
            </Button>
        </TableCell>
    )
}

ActionCell.propTypes = {
    cell: rowCellType.isRequired,
    isItemSelected: PropTypes.bool.isRequired,
}

export default memo(ActionCell)
