import React from "react"
import { render, screen, fireEvent, act } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { MemoryRouter } from "react-router-dom"
import Header from "./Header"
import { AppContext } from "../../state/app.context"

vi.mock("../../services/auth.service", () => ({
    logoutUser: vi.fn(() => Promise.resolve()),
}))

vi.mock("../../services/users.service", () => ({
    getUserDataForHeader: vi.fn(async (uid) => ({
        firstname: "John",
        avatar: "",
    })),
}))

// Mock useNavigate
const mockNavigate = vi.fn()
vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom")
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    }
})

describe("Header component", () => {
    it("renders the header and handles user interactions", async () => {
        const mockUser = { uid: "123" }

        const mockSetAppState = vi.fn()
        const mockSetMode = vi.fn()
        const mockMode = "light"

        render(
            <AppContext.Provider
                value={{
                    user: mockUser,
                    userData: null,
                    setAppState: mockSetAppState,
                }}
            >
                <MemoryRouter>
                    <Header mode={mockMode} setMode={mockSetMode} />
                </MemoryRouter>
            </AppContext.Provider>,
        )

        // Wait for "Loading..." to disappear
        await screen.findByText(/Stock Market Dashboard/i)

        // Verify the title is rendered
        expect(screen.getByText(/Stock Market Dashboard/i)).toBeInTheDocument()
        expect(screen.getByText(/Where stocks meet interactivity/i)).toBeInTheDocument()

        // Interact with the profile button
        const profileButton = screen.getByText(/Profile/i)
        fireEvent.click(profileButton)

        // Interact with the "LogOut" button
        const logoutButton = await screen.findByText(/LogOut/i)
        await act(async () => {
            fireEvent.click(logoutButton)
        })

        // Verify navigation to login page
        expect(mockNavigate).toHaveBeenCalledWith("/login")
    })
})
