import React from "react"
import { render, screen, fireEvent, act } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { MemoryRouter } from "react-router-dom"
import Wallet from "./Wallet"
import { AppContext } from "../../state/app.context"
import { updateUserWallet } from "../../services/users.service"

vi.mock("../../services/stock.service", () => ({
    navigateToStockDetails: vi.fn(),
}))

vi.mock("../../services/users.service", () => ({
    getUserDataForProfile: vi.fn(async (uid) => ({
        [uid]: {
            firstname: "John",
            wallet: [
                { stock: "AAPL", shares: 10, addedAt: "2025-01-22T07:50:29.578Z" },
                { stock: "GOOGL", shares: 5, addedAt: "2025-01-22T07:50:29.578Z" },
            ],
        },
    })),
    updateUserWallet: vi.fn(),
}))

// Mock global alert
vi.spyOn(window, "alert").mockImplementation(() => {})

// Mock useNavigate
const mockNavigate = vi.fn()
vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom")
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    }
})

describe("Wallet component", () => {
    it("renders wallet and handles sell and view actions", async () => {
        const mockUser = { uid: "123" }

        render(
            <AppContext.Provider
                value={{
                    user: mockUser,
                }}
            >
                <MemoryRouter>
                    <Wallet />
                </MemoryRouter>
            </AppContext.Provider>,
        )

        // Wait for the loading spinner to disappear
        await screen.findByText(/A list of all the stocks that you bought, John:/)

        // Ensure the list renders
        const listItems = await screen.findAllByRole("listitem")
        expect(listItems).toHaveLength(2)

        // Interact with the "Sell" button
        const sellButtons = screen.getAllByText(/Sell/i)

        await act(async () => {
            fireEvent.click(sellButtons[0])
        })

        // Verify navigation to the sell page
        expect(mockNavigate).toHaveBeenCalledWith(`/buySellProcess/AAPL/SELL`)

        // Interact with the "View Details" button
        const viewButtons = screen.getAllByText(/View Details/i)

        await act(async () => {
            fireEvent.click(viewButtons[0])
        })

        // Verify navigation to the stock details page
        expect(mockNavigate).toHaveBeenCalledWith(expect.stringContaining("AAPL"))
    })
})
