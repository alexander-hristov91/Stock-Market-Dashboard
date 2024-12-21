import PropTypes from "prop-types"
import ActionCell from "../Cells/ActionCell"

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
