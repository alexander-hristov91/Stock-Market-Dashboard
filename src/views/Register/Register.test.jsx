import React from "react"
import { render, screen, fireEvent, act } from "@testing-library/react"
import { describe, it, expect, vi, beforeEach } from "vitest"
import { MemoryRouter } from "react-router-dom"
import Register from "./Register"
import { AppContext } from "../../state/app.context"
import { registerUser } from "../../services/auth.service"
import { createUserProfile } from "../../services/users.service.js"

vi.mock("../../services/auth.service", () => ({
    registerUser: vi.fn(),
}))

vi.mock("../../services/users.service.js", () => ({
    createUserProfile: vi.fn(),
}))

describe("Register component", () => {
    let mockSetAppState

    beforeEach(() => {
        mockSetAppState = vi.fn()
        vi.clearAllMocks()
    })

    it("renders correctly", () => {
        render(
            <AppContext.Provider value={{ setAppState: mockSetAppState }}>
                <MemoryRouter>
                    <Register />
                </MemoryRouter>
            </AppContext.Provider>,
        )

        expect(screen.getByRole("heading", { name: /register/i })).toBeInTheDocument()
        expect(screen.getByLabelText(/username/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/first name/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/last name/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
        expect(screen.getByRole("button", { name: /register/i })).toBeInTheDocument()
    })

    it("shows an alert if email or password is missing", async () => {
        const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {})

        render(
            <AppContext.Provider value={{ setAppState: mockSetAppState }}>
                <MemoryRouter>
                    <Register />
                </MemoryRouter>
            </AppContext.Provider>,
        )

        const registerButton = screen.getByRole("button", { name: /register/i })

        await act(async () => {
            fireEvent.click(registerButton)
        })

        expect(alertMock).toHaveBeenCalledWith("No credentials provided!")
        alertMock.mockRestore()
    })

    it("calls registerUser and createUserProfile on successful registration", async () => {
        registerUser.mockResolvedValueOnce({ user: { uid: "12345" } })

        render(
            <AppContext.Provider value={{ setAppState: mockSetAppState }}>
                <MemoryRouter>
                    <Register />
                </MemoryRouter>
            </AppContext.Provider>,
        )

        fireEvent.change(screen.getByLabelText(/username/i), { target: { value: "testuser" } })
        fireEvent.change(screen.getByLabelText(/first name/i), { target: { value: "John" } })
        fireEvent.change(screen.getByLabelText(/last name/i), { target: { value: "Doe" } })
        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "test@example.com" } })
        fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "password123" } })

        const registerButton = screen.getByRole("button", { name: /register/i })

        await act(async () => {
            fireEvent.click(registerButton)
        })

        expect(registerUser).toHaveBeenCalledWith("test@example.com", "password123")
        expect(createUserProfile).toHaveBeenCalledWith("testuser", "John", "Doe", "12345", "test@example.com")
        expect(mockSetAppState).toHaveBeenCalledWith({ user: { uid: "12345" }, userData: null })
        expect(screen.getByText("Registration successful! You can now use our application.")).toBeInTheDocument()
    })

    it("shows an alert if registration fails", async () => {
        const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {})
        registerUser.mockRejectedValueOnce(new Error("Registration failed"))

        render(
            <AppContext.Provider value={{ setAppState: mockSetAppState }}>
                <MemoryRouter>
                    <Register />
                </MemoryRouter>
            </AppContext.Provider>,
        )

        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "test@example.com" } })
        fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "password123" } })

        const registerButton = screen.getByRole("button", { name: /register/i })

        await act(async () => {
            fireEvent.click(registerButton)
        })

        expect(registerUser).toHaveBeenCalledWith("test@example.com", "password123")
        expect(alertMock).toHaveBeenCalledWith("Registration failed")
        alertMock.mockRestore()
    })
})
