import { Button } from "@mui/material"
import PropTypes from "prop-types"
import { memo } from "react"
import { useAppSelector } from "../../../app/hooks"
import { selectGetSymbolsDataErrors, selectGetSymbolsDataLoading } from "../../../shared/dataSlice"
import { TableCell } from "../../../theme"
import { rowCellType } from "../tableTypes"

const ActionCell = ({ cell: { id, val, align }, isItemSelected }) => {
    const errors = useAppSelector(selectGetSymbolsDataErrors)
    const loading = useAppSelector(selectGetSymbolsDataLoading)

    // Is this way of error look up is valid?
    // TIME_SERIES_MONTHLY is hard coded, but I can't think of a better way to 'subscribe' to a potential error
    // that is generated from a specific service
    const buttonHasError = errors[`TIME_SERIES_MONTHLY/${val}`]

    const buttonColor = buttonHasError ? "error" : "primary"

    return (
        <TableCell key={id} align={align ? align : "left"}>
            <Button type="button" fullWidth variant={isItemSelected ? "contained" : "outlined"} disabled={loading} color={buttonColor}>
                {val}
            </Button>
        </TableCell>
    )
}

ActionCell.propTypes = {
    cell: rowCellType.isRequired,
    isItemSelected: PropTypes.bool.isRequired,
}

export default memo(ActionCell)
