import { render } from "@testing-library/react"
import { Provider } from "react-redux"
import { describe, expect, it } from "vitest"
import { makeStore } from "../../app/store"
import SnackbarModal from "./SnackbarModal"

const errorMessage = "Error getting results for 'C'"
const error = {
    "SYMBOL_SEARCH/C": {
        key: "SYMBOL_SEARCH/C",
        severity: "error",
        type: "partial",
        message: errorMessage,
        params: {
            function: "SYMBOL_SEARCH",
            keywords: "C",
        },
    },
}
const preloadedState = {
    snackbarModal: {
        errors: { ...error },
    },
}

const mockStore = makeStore(preloadedState)

describe("SnackbarModal Component", () => {
    it("renders the SnackbarModal with error", () => {
        const { container } = render(
            <Provider store={mockStore}>
                <SnackbarModal />
            </Provider>,
        )

        // Test that the message appears
        const messageElement = container.querySelector("p")
        expect(messageElement).toHaveTextContent(errorMessage)
    })
})
