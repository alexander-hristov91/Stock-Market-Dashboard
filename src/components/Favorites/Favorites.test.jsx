import React from "react"
import { render, screen, fireEvent, act } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { MemoryRouter } from "react-router-dom"
import Favorites from "./Favorites"
import { AppContext } from "../../state/app.context"
import { updateUserFavorites } from "../../services/users.service"

vi.mock("../../services/stock.service", () => ({
    navigateToStockDetails: vi.fn(),
}))

vi.mock("../../services/users.service", () => ({
    getUserDataForProfile: vi.fn(async (uid) => ({
        [uid]: {
            firstname: "John",
            favorites: [
                { stock: "AAPL", addedAt: "2025-01-22T07:50:29.578Z" },
                { stock: "GOOGL", addedAt: "2025-01-22T07:50:29.578Z" },
            ],
        },
    })),
    updateUserFavorites: vi.fn(),
}))

describe("Favorites component", () => {
    it("renders favorites and handles remove button click", async () => {
        const mockUser = { uid: "123" }

        // Mock global alert using vi.spyOn
        const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {})

        render(
            <AppContext.Provider
                value={{
                    user: mockUser,
                }}
            >
                <MemoryRouter>
                    <Favorites />
                </MemoryRouter>
            </AppContext.Provider>,
        )

        // Wait for the loading spinner to disappear
        await screen.findByText(/A list of your portfolio, John:/)

        // Ensure the list renders
        const listItems = await screen.findAllByRole("listitem")
        expect(listItems).toHaveLength(2)

        // Interact with the "Remove" button
        const removeButtons = screen.getAllByText(/Remove/i)

        // Simulate removal
        await act(async () => {
            fireEvent.click(removeButtons[0])
        })

        // Check if alert was called
        expect(alertMock).toHaveBeenCalledWith("AAPL removed from your portfolio!")

        // Mock updateUserFavorites to simulate a successful removal
        vi.mocked(updateUserFavorites).mockResolvedValueOnce()

        // Verify the DOM update after the removal
        expect(await screen.findAllByRole("listitem")).toHaveLength(1)
        expect(screen.queryByText("AAPL")).not.toBeInTheDocument()

        // Restore the original alert
        alertMock.mockRestore()
    })
})
