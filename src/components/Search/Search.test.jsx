import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import Search from "./Search"

describe("Search Component", () => {
    it("renders the Search component with the given label", () => {
        render(<Search label="Search Label" onChange={vi.fn()} />)
        const labels = screen.getAllByText(/Search Label/i)
        expect(labels.length).toBe(2)
    })

    it("calls onChange after the specified delay when typing", async () => {
        vi.useFakeTimers() // Mock timers for debounce
        const mockOnChange = vi.fn()
        const { container } = render(<Search label="Search Label" onChange={mockOnChange} delay={500} />)

        const input = container.querySelector("#search")

        fireEvent.change(input, { target: { value: "test" } })

        // Ensure `onChange` is not called immediately
        expect(mockOnChange).not.toHaveBeenCalled()

        // Fast-forward time to trigger debounce
        vi.advanceTimersByTime(500)

        // Check if `onChange` is called
        expect(mockOnChange).toHaveBeenCalledTimes(1)
        expect(mockOnChange).toHaveBeenCalledWith(
            expect.objectContaining({
                target: expect.objectContaining({ value: "test" }),
            }),
        )

        vi.useRealTimers() // Restore real timers
    })

    it("resets debounce timer on quick consecutive input", () => {
        vi.useFakeTimers()
        const mockOnChange = vi.fn()
        const { container } = render(<Search label="Search Label" onChange={mockOnChange} delay={500} />)

        const input = container.querySelector("#search")

        // First input
        fireEvent.change(input, { target: { value: "t" } })
        vi.advanceTimersByTime(300) // Not enough to trigger debounce
        expect(mockOnChange).not.toHaveBeenCalled()

        // Second input before debounce completes
        fireEvent.change(input, { target: { value: "te" } })
        vi.advanceTimersByTime(300)
        expect(mockOnChange).not.toHaveBeenCalled()

        // Let the debounce timer complete
        vi.advanceTimersByTime(200)
        expect(mockOnChange).toHaveBeenCalledTimes(1)

        vi.useRealTimers()
    })

    it("calls onChange immediately if no delay is provided", () => {
        vi.useFakeTimers()
        const mockOnChange = vi.fn()
        const { container } = render(<Search label="Search Label" onChange={mockOnChange} />)

        const input = container.querySelector("#search")
        fireEvent.change(input, { target: { value: "test" } })
        // The default delay is 0, but it still passes through setTimeout, which makes it async
        vi.advanceTimersByTime(0)
        // Since no delay is provided, `onChange` should still be called immediately
        expect(mockOnChange).toHaveBeenCalledTimes(1)
        expect(mockOnChange).toHaveBeenCalledWith(
            expect.objectContaining({
                target: expect.objectContaining({ value: "test" }),
            }),
        )
    })

    it("renders the search icon button", () => {
        render(<Search label="Search Label" onChange={vi.fn()} />)
        const iconButton = screen.getByRole("button")
        expect(iconButton).toBeInTheDocument()
    })
})
