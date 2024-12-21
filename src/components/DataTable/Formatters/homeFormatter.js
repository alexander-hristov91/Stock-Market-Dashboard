import PropTypes from "prop-types"
import ActionCell from "../Cells/ActionCell"

/**
 * Formats the input data into a structured table with columns and rows.
 * The columns are predefined with specific IDs and labels, and the rows are
 * mapped from the input data, with each row containing a set of cells that
 * correspond to the predefined columns.
 *
 * @param {Array<Object>} data - The input data to format. Each object in the array
 *                               represents a row, with keys corresponding to
 *                               the column IDs (e.g., "symbol", "name", etc.).
 *
 * @returns {Object} - An object containing:
 *   - {Array<Object>} headCells: An array of column definitions, each with an
 *     `id` and `label` (and optionally `align` and `CellComponent`).
 *   - {Array<Object>} rows: An array of row data, each with an `id` (the row
 *     identifier) and a `cols` array containing the formatted cells for the row.
 *
 */
export const homeTableFormatter = (data) => {
    // id should be exactly the same as the property in the cleaned response
    // Bad "5. marketOpen"
    // Bad "marketopen" - wrong case
    // Good "marketOpen"

    /* id and label are required */
    const headCells = [
        {
            id: "symbol",
            label: "Symbol",
        },
        {
            id: "name",
            label: "Name",
        },
        {
            id: "region",
            label: "Region",
        },
        {
            id: "type",
            label: "Type",
        },
        {
            id: "marketOpen",
            label: "Market Open",
        },
        {
            id: "marketClose",
            label: "Market Close",
        },
        {
            id: "timezone",
            label: "Time Zone",
        },
        {
            id: "currency",
            label: "Currency",
        },
        {
            id: "matchScore",
            align: "right",
            label: "Match Score",
        },
    ]

    const rows = data.map((result) => {
        /* Each row must have an id */
        const dataRow = {
            id: result.symbol,
        }
        // Row cells
        /* Each row must have array of columns */
        dataRow.cols = headCells.map((col) => {
            const colCell = { ...col }
            if (colCell.id === "symbol") {
                // Assign custom component if you need one
                colCell.CellComponent = ActionCell
            }
            /* Each cell of each row, must contain a value */
            colCell.val = result[col.id]
            return colCell
        })
        return dataRow
    })

    return { headCells, rows }
}

homeTableFormatter.propTypes = {
    data: PropTypes.arrayOf(
        PropTypes.shape({
            symbol: PropTypes.string,
            name: PropTypes.string,
            type: PropTypes.string,
            region: PropTypes.string,
            marketOpen: PropTypes.string,
            marketClose: PropTypes.string,
            timezone: PropTypes.string,
            currency: PropTypes.string,
            matchScore: PropTypes.string,
        }),
    ).isRequired,
}
