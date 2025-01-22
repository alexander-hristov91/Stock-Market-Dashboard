import { Box, TableCell, TableHead, TableRow, TableSortLabel } from "@mui/material"
import { visuallyHidden } from "@mui/utils"
import PropTypes from "prop-types"
import { headType, orderType } from "./tableTypes"

const headerStyles = {
    // To ensure the headers always remain on one line
    whiteSpace: "nowrap", // Prevent wrapping
    overflow: "hidden", // Hide overflowing text
    textOverflow: "ellipsis", // Add ellipsis for overflow
}

/**
 * A table header component that displays sortable columns with labels and sorting direction.
 * It renders the header cells with clickable sort functionality based on the provided sorting state.
 *
 * @param {Object} props - The component props.
 * @param {Array} props.headCells - The array of head cell objects containing `id`, `label`, and optional `align` properties.
 * @param {string} props.order - The current sorting direction, either "asc" or "desc".
 * @param {string} props.orderBy - The property ID that is currently sorted by.
 * @param {function} props.onRequestSort - The callback function to handle the sort request.
 *
 * @returns {JSX.Element} The rendered `TableHead` with `TableRow` and sortable `TableCell` elements.
 *
 * @component
 * @example
 * const headCells = [
 *   { id: 'name', label: 'Name', align: 'left' },
 *   { id: 'age', label: 'Age', align: 'right' },
 * ];
 * const order = 'asc';
 * const orderBy = 'name';
 * const onRequestSort = (event, property) => { ... };
 *
 * return (
 *   <EnhancedTableHead
 *     headCells={headCells}
 *     order={order}
 *     orderBy={orderBy}
 *     onRequestSort={onRequestSort}
 *   />
 * );
 *
 */
const EnhancedTableHead = ({ headCells, order, orderBy, onRequestSort }) => {
    const createSortHandler = (property) => (event) => {
        onRequestSort(event, property)
    }

    return (
        <TableHead>
            <TableRow>
                {headCells.map(({ id, label, align }) => (
                    <TableCell key={id} style={headerStyles} align={align ? align : "left"} sortDirection={orderBy === id ? order : false}>
                        <TableSortLabel active={orderBy === id} hideSortIcon={false} direction={orderBy === id ? order : "asc"} onClick={createSortHandler(id)}>
                            {label}
                            {orderBy === id ? (
                                <Box component="span" sx={visuallyHidden}>
                                    {order === "desc" ? "sorted descending" : "sorted ascending"}
                                </Box>
                            ) : null}
                        </TableSortLabel>
                    </TableCell>
                ))}
            </TableRow>
        </TableHead>
    )
}

EnhancedTableHead.propTypes = {
    headCells: headType.isRequired,
    onRequestSort: PropTypes.func.isRequired,
    order: orderType,
    orderBy: PropTypes.string.isRequired,
}

export default EnhancedTableHead
