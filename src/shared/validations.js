export const areSelectedSymbolsValid = (selectedSymbols) => {
    return selectedSymbols && Array.isArray(selectedSymbols) && selectedSymbols.length > 0
}

export const isSearchInputValid = (searchInput) => {
    return searchInput && typeof searchInput === "string" && searchInput.length > 0
}
