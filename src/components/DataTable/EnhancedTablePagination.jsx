import { TablePagination } from "@mui/material"
import PropTypes from "prop-types"

const EnhancedTablePagination = ({ rowsCount, rowsPerPage, page, handleChangePage, handleChangeRowsPerPage }) => {
    return (
        <TablePagination
            rowsPerPageOptions={[5, 10, 25, { label: "All", value: -1 }]}
            component="div"
            count={rowsCount}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="Show"
        />
    )
}

EnhancedTablePagination.propTypes = {
    rowsCount: PropTypes.number,
    rowsPerPage: PropTypes.number,
    page: PropTypes.number,
    handleChangePage: PropTypes.func,
    handleChangeRowsPerPage: PropTypes.func,
}
export default EnhancedTablePagination
