import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import Search from "./Search"

describe("MyComponent", () => {
    it("renders correctly", () => {
        render(
            <Search
                label="Test Label"
                onChange={(input) => {
                    console.log(input)
                }}
            />,
        )
        const labels = screen.getAllByText(/Test Label/i)
        expect(labels.length).toBe(2)
    })
})
