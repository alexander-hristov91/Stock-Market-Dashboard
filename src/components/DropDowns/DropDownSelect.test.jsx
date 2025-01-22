import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import PropTypes from "prop-types"
import { describe, expect, it, vi } from "vitest"
import DropDownSelect from "./DropDownSelect"

// Mock CustomComponent
const MockCustomComponent = ({ params }) => <div id={params.key}>{params.text}</div>
MockCustomComponent.propTypes = { params: PropTypes.object }

describe("DropDownSelect Component", () => {
    const mockOptions = [
        {
            key: "ACC123456789",
            accountId: "ACC123456789",
            accountHolderName: "Teodor Todorov",
            bankName: "First National Bank",
            accountType: "Checking",
            balance: 1250.75,
            currency: "USD",
            text: "ACC123456789",
        },
        {
            key: "ACC987654321",
            accountId: "ACC987654321",
            accountHolderName: "Teodor Todorov",
            bankName: "Global Trust Bank",
            accountType: "Savings",
            balance: 9450.5,
            currency: "USD",
            text: "ACC987654321",
        },
    ]
    const mockOnSelect = vi.fn()

    it("renders correctly with CustomComponent props", async () => {
        const { container } = render(<DropDownSelect value="" options={mockOptions} onSelect={mockOnSelect} label="Test Label" CustomComponent={MockCustomComponent} />)

        // Simulate clicking the dropdown to open it
        const input = container.querySelector(`#intervals-select`)
        await userEvent.click(input)

        // Wait for the options to be rendered
        const options = await screen.findAllByRole("option")

        // Assert the options are rendered correctly
        expect(options.length).toBe(2)
        expect(options[0]).toHaveTextContent("ACC123456789")
        expect(options[1]).toHaveTextContent("ACC987654321")
    })

    it("renders correctly without CustomComponent props", async () => {
        const { container } = render(<DropDownSelect value="" options={mockOptions} onSelect={mockOnSelect} label="Test Label" />)

        // Simulate clicking the dropdown to open it
        const input = container.querySelector(`#intervals-select`)
        await userEvent.click(input)

        // Wait for the options to be rendered
        const options = await screen.findAllByRole("option")

        // Assert the options are rendered correctly
        expect(options.length).toBe(2)
        expect(options[0]).toHaveTextContent("ACC123456789")
        expect(options[1]).toHaveTextContent("ACC987654321")
    })
})
