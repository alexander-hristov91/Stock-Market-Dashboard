export const areSelectedSymbolsValid = (selectedSymbols) => {
    return selectedSymbols && Array.isArray(selectedSymbols) && selectedSymbols.length > 0
}

export const isSearchInputValid = (searchInput) => {
    return searchInput && typeof searchInput === "string" && searchInput.length > 0
}

export const isFrequencyValid = (frequency) => {
    const allowedFrequencies = ["1min", "5min", "15min", "30min", "60min", "daily", "weekly", "monthly"]
    return frequency && typeof frequency === "string" && allowedFrequencies.includes(frequency)
}
