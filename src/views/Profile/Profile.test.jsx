import React from "react"
import { render, screen, fireEvent, act } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { MemoryRouter } from "react-router-dom"
import { AppContext } from "../../state/app.context"
import { logoutUser } from "../../services/auth.service"
import Header from "../../components/Header/Header"

vi.mock("../../services/auth.service", () => ({
    logoutUser: vi.fn(),
}))

const mockNavigate = vi.fn()
vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom")
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    }
})

describe("Header component", () => {
    it("renders the header and handles user logout", async () => {
        const mockUser = { uid: "123" }
        const mockSetAppState = vi.fn()

        render(
            <AppContext.Provider
                value={{
                    user: mockUser,
                    userData: { username: "JohnDoe", avatar: "" },
                    setAppState: mockSetAppState,
                }}
            >
                <MemoryRouter>
                    <Header />
                </MemoryRouter>
            </AppContext.Provider>,
        )

        // Ensure the header renders
        expect(screen.getByText(/Stock Market Dashboard/i)).toBeInTheDocument()

        // Simulate clicking the "Profile" button to open the dropdown menu
        fireEvent.click(screen.getByText(/Profile/i))

        // Wait for the "LogOut" button to appear in the dropdown
        const logoutButton = await screen.findByText(/LogOut/i)

        // Simulate clicking "LogOut"
        await act(async () => {
            fireEvent.click(logoutButton)
        })

        // Verify logoutUser and navigation
        expect(logoutUser).toHaveBeenCalled()
        expect(mockNavigate).toHaveBeenCalledWith("/login")
    })
})
