export const tableFormatter = (data) => {
    // id should be exactly the same as the property in the cleaned response
    // Bad "5. marketOpen"
    // Bad "marketopen" - wrong case
    // Good "marketOpen"

    /* id and label are required */
    const headCells = [
        {
            id: "timeStamp",
            label: "Date",
        },
        {
            id: "open",
            label: "Open",
        },
        {
            id: "high",
            label: "High",
        },
        {
            id: "low",
            label: "Low",
        },
        {
            id: "close",
            label: "Close",
        },
        {
            id: "volume",
            label: "Volume",
        },
    ]

    const rows = data.map((result, index) => {
        /* Each row must have an id */
        const dataRow = {
            id: `${index}`,
        }
        // Row cells
        /* Each row must have array of columns */
        dataRow.cols = headCells.map((col) => {
            const colCell = { ...col }
            /* Each cell of each row, must contain a value */
            colCell.val = result[col.id]
            return colCell
        })
        return dataRow
    })

    return { headCells, rows }
}
