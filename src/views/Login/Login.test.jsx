import React from "react"
import { render, screen, fireEvent, act } from "@testing-library/react"
import { describe, it, expect, vi, beforeEach } from "vitest"
import { MemoryRouter } from "react-router-dom"
import Login from "./Login"
import { AppContext } from "../../state/app.context"
import { loginUser } from "../../services/auth.service"

// Mock services
vi.mock("../../services/auth.service", () => ({
    loginUser: vi.fn(),
}))

const mockNavigate = vi.fn()

vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom")
    return {
        ...actual,
        useNavigate: () => mockNavigate,
        useLocation: () => ({ state: { from: { pathname: "/dashboard" } } }),
    }
})

describe("Login component", () => {
    let mockSetAppState

    beforeEach(() => {
        mockSetAppState = vi.fn()
        mockNavigate.mockClear()
    })

    it("renders correctly", () => {
        render(
            <AppContext.Provider value={{ setAppState: mockSetAppState }}>
                <MemoryRouter>
                    <Login />
                </MemoryRouter>
            </AppContext.Provider>,
        )

        expect(screen.getByRole("heading", { name: /login/i })).toBeInTheDocument()
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
        expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument()
    })

    it("shows an error if email or password is missing", async () => {
        render(
            <AppContext.Provider value={{ setAppState: mockSetAppState }}>
                <MemoryRouter>
                    <Login />
                </MemoryRouter>
            </AppContext.Provider>,
        )

        const loginButton = screen.getByRole("button", { name: /login/i })

        await act(async () => {
            fireEvent.click(loginButton)
        })

        expect(screen.getByText("Please provide both email and password.")).toBeInTheDocument()
    })

    it("calls loginUser and navigates on successful login", async () => {
        loginUser.mockResolvedValueOnce({ user: { uid: "12345" } })

        render(
            <AppContext.Provider value={{ setAppState: mockSetAppState }}>
                <MemoryRouter>
                    <Login />
                </MemoryRouter>
            </AppContext.Provider>,
        )

        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "test@example.com" } })
        fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "password123" } })

        const loginButton = screen.getByRole("button", { name: /login/i })

        await act(async () => {
            fireEvent.click(loginButton)
        })

        expect(loginUser).toHaveBeenCalledWith("test@example.com", "password123")
        expect(mockSetAppState).toHaveBeenCalledWith({
            user: { uid: "12345" },
            userData: null,
        })
        expect(mockNavigate).toHaveBeenCalledWith("/dashboard")
    })

    it("shows an error if login fails", async () => {
        loginUser.mockRejectedValueOnce(new Error("Invalid credentials"))

        render(
            <AppContext.Provider value={{ setAppState: mockSetAppState }}>
                <MemoryRouter>
                    <Login />
                </MemoryRouter>
            </AppContext.Provider>,
        )

        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "test@example.com" } })
        fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "wrongpassword" } })

        const loginButton = screen.getByRole("button", { name: /login/i })

        await act(async () => {
            fireEvent.click(loginButton)
        })

        expect(loginUser).toHaveBeenCalledWith("test@example.com", "wrongpassword")
        expect(screen.getByText("Invalid credentials")).toBeInTheDocument()
    })
})
