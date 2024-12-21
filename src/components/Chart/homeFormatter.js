import PropTypes from "prop-types"
import { objectKeysFormatter } from "../../utils/objectKeysFormatter"
import ActionCell from "../Cells/ActionCell"

const sampleData = (stockData) => {
    // "1. Information": "Weekly Prices (open, high, low, close) and Volumes",
    // "2. Symbol": "IBM",
    // "3. Last Refreshed": "2024-11-29",
    // "4. Time Zone": "US/Eastern"

    // const meta = data["Meta Data"]
    // const info = +meta["1. Information"]
    // const stockSymbol = +meta["2. Symbol"]
    // const lastRefresh = +meta["3. Last Refreshed"]
    // const timeZone = +meta["4. Time Zone"]

    const formattedData = objectKeysFormatter(stockData)

    const days = stockData["Weekly Time Series"]
    return Object.keys(days)
        .map((date) => {
            const open = +days[date]["1. open"]
            const high = +days[date]["2. high"]
            const low = +days[date]["3. low"]
            const close = +days[date]["4. close"]

            return { time: date, open, high, low, close }
        })
        .reverse()
}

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
