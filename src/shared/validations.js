import { FREQUENCIES } from "../app/constants"

export const areSelectedSymbolsValid = (selectedSymbols) => {
    return selectedSymbols && Array.isArray(selectedSymbols) && selectedSymbols.length > 0
}

export const isSearchInputValid = (searchInput) => {
    return searchInput && typeof searchInput === "string" && searchInput.length > 0
}

export const isFrequencyValid = (frequency) => {
    const allowedFrequencies = [
        FREQUENCIES.ONE_MIN,
        FREQUENCIES.FIVE_MIN,
        FREQUENCIES.FIFTEEN_MIN,
        FREQUENCIES.THIRTY_MIN,
        FREQUENCIES.SIXTY_MIN,
        FREQUENCIES.DAILY,
        FREQUENCIES.WEEKLY,
        FREQUENCIES.MONTHLY,
    ]
    return frequency && typeof frequency === "string" && allowedFrequencies.includes(frequency)
}

export const isAPIFrequencyValid = (frequency) => {
    const allowedFrequencies = [FREQUENCIES.DAILY, FREQUENCIES.WEEKLY, FREQUENCIES.MONTHLY]
    return frequency && typeof frequency === "string" && allowedFrequencies.includes(frequency)
}

export const isSymbolValid = (symbol) => {
    return symbol && typeof symbol === "string" && symbol.length > 0
}
