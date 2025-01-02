import PropTypes from "prop-types"

export const orderType = PropTypes.oneOf(["asc", "desc"])

export const rowCellType = PropTypes.shape({
    id: PropTypes.string.isRequired,
    val: PropTypes.string.isRequired,
    label: PropTypes.string,
    align: PropTypes.oneOf(["right", "left", "center", "inherit", "justify"]),
    CellComponent: PropTypes.elementType,
})

export const headType = PropTypes.arrayOf(
    PropTypes.shape({
        id: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
        align: PropTypes.string,
    }),
)

export const rowType = PropTypes.arrayOf(
    PropTypes.shape({
        id: PropTypes.string,
        cols: PropTypes.arrayOf(rowCellType),
    }),
)

export const colsRowsNumType = {
    cols: PropTypes.number,
    rows: PropTypes.number,
}

export const skeletonShape = PropTypes.shape(colsRowsNumType)

export const EnhancedTableType = {
    //headCells: PropTypes.oneOf([headType, null]).isRequired, // Failed prop type: The prop `headCells` is marked as required in `EnhancedTable`, but its value is `null`.
    headCells: headType,
    rows: rowType,
    selected: PropTypes.arrayOf(PropTypes.string),
    onRowSelect: PropTypes.func.isRequired,
    skeleton: skeletonShape,
    defaultSortColumn: PropTypes.string,
    defaultOrder: orderType,
    defaultRowsPerPage: PropTypes.number,
    allResults: PropTypes.bool,
    loading: PropTypes.bool,
}
