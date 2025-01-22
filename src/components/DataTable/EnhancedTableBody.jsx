import { TableBody, TableRow } from "@mui/material"
import PropTypes from "prop-types"
import { TableCell } from "../../theme"
import EmptyRows from "./Rows/EmptyRows"
import LoaderRow from "./Rows/LoaderRow"
import NoDataRow from "./Rows/NoDataRow"
import { rowType } from "./tableTypes"

/**
 * EnhancedTableBody is a component that renders a table body with rows,
 * including loaders, data rows, and placeholders for empty or no data states.
 *
 * @param {Object} props - The props object.
 * @param {number} props.numberOfCols - The number of columns in the table, used to render placeholder rows.
 * @param {boolean} props.loading - Indicates if the table is in a loading state, rendering loader rows if true.
 * @param {Function} props.handleRowSelect - Callback function triggered when a row is clicked, receiving the event and row ID.
 * @param {string|number|null} props.selected - Array of IDs of the selected rows, used to apply selection styles.
 * @param {Array<Object>} props.visibleRows - The array of visible rows to display, where each row contains `id` and `cols`.
 * @param {number} props.emptyRows - The number of empty rows to display at the bottom of the table for consistent layout.
 *
 * @returns {JSX.Element} The rendered table body with data, loaders, or placeholder rows.
 */
const EnhancedTableBody = ({ numberOfCols, loading, handleRowSelect, selected, visibleRows, emptyRows }) => {
    return (
        <TableBody>
            <LoaderRow numberOfCols={numberOfCols} active={loading} />
            {visibleRows.length > 0 &&
                visibleRows.map((row) => {
                    const isItemSelected = selected.includes(row.id)
                    return (
                        <TableRow
                            hover
                            onClick={(event) => handleRowSelect(event, row.id)}
                            role="checkbox"
                            aria-checked={isItemSelected}
                            tabIndex={-1}
                            key={row.id}
                            selected={isItemSelected}
                            sx={{ cursor: "pointer" }}
                        >
                            {row.cols.map((cell) => {
                                const { id, align, label, CellComponent, val } = cell
                                if (CellComponent) {
                                    return <CellComponent key={id} cell={cell} isItemSelected={isItemSelected} />
                                } else {
                                    return (
                                        <TableCell key={id} align={align ? align : "left"}>
                                            {val}
                                        </TableCell>
                                    )
                                }
                            })}
                        </TableRow>
                    )
                })}
            {visibleRows.length === 0 && <NoDataRow rows={3} cols={numberOfCols} />}
            {visibleRows.length > 0 && emptyRows > 0 && <EmptyRows rows={emptyRows} cols={numberOfCols} />}
        </TableBody>
    )
}

EnhancedTableBody.propTypes = {
    numberOfCols: PropTypes.number,
    loading: PropTypes.bool.isRequired,
    handleRowSelect: PropTypes.func,
    selected: PropTypes.arrayOf(PropTypes.string),
    visibleRows: rowType.isRequired,
    emptyRows: PropTypes.number,
}
export default EnhancedTableBody
