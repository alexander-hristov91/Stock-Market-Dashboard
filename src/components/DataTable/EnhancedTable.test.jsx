import { render } from "@testing-library/react"
import { Provider } from "react-redux"
import { describe, expect, it, vi } from "vitest"
import { store } from "../../app/store"
import ActionCell from "./Cells/ActionCell"
import EnhancedTable from "./EnhancedTable"

const mockStore = store

const mockHeadCells = [
    {
        id: "symbol",
        label: "Symbol",
    },
    {
        id: "name",
        label: "Name",
    },
]

const mockRows = [
    {
        id: "AAPL",
        cols: [
            {
                id: "symbol",
                label: "Symbol",
                CellComponent: ActionCell,
                val: "AAPL",
            },
            {
                id: "name",
                label: "Name",
                val: "AAPL Company",
            },
        ],
    },
    {
        id: "A",
        cols: [
            {
                id: "symbol",
                label: "Symbol",
                CellComponent: ActionCell,
                val: "A",
            },
            {
                id: "name",
                label: "Name",
                val: "Agilent Technologies Inc",
            },
        ],
    },
]

describe("EnhancedTable Component", () => {
    const defaultProps = {
        headCells: mockHeadCells,
        rows: mockRows,
        onRowSelect: vi.fn(),
        defaultSortColumn: "name",
        defaultOrder: "asc",
        defaultRowsPerPage: 5,
        loading: false,
        skeleton: { cols: 2, rows: 4 },
    }

    it("renders the table with data", () => {
        const { container } = render(
            <Provider store={mockStore}>
                <EnhancedTable {...defaultProps} />
            </Provider>,
        )
        // Test columns count
        const thead = container.querySelector("thead")
        const cols = thead.querySelectorAll("th")
        expect(cols.length).toBe(mockHeadCells.length)

        // Test rows count
        const tbody = container.querySelector("tbody")
        const rows = tbody.querySelectorAll("tr")
        expect(rows.length).toBe(mockRows.length + 1) // + 1 for the loader row
    })
})
