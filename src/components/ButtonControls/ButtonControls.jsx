import { Box } from "@mui/material"
import PropTypes from "prop-types"
import React, { useContext } from "react"
import { useAppSelector } from "../../app/hooks"
import { selectGetSymbolsDataErrors } from "../../shared/dataSlice"
import { AppContext } from "../../state/app.context"
import ButtonControl from "./ButtonControl"

const ButtonControls = ({ selectedSymbols }) => {
    // User does not yet have favorites or wallet
    const { user } = useContext(AppContext)

    const errors = useAppSelector(selectGetSymbolsDataErrors)

    const tempUser = { favorites: ["IBM", "SAIC"], wallet: ["AAPL", "A", "BA"] }

    let disabled = true
    if (selectedSymbols.length === 0 || selectedSymbols.length > 1) {
        disabled = true
    }

    let isFavorite = false
    let isInWallet = false

    if (selectedSymbols.length === 1) {
        // Is this way of error look up is valid?
        // TIME_SERIES_MONTHLY is hard coded, but I can't think of a better way to 'subscribe' to a potential error
        // that is generated from a specific service
        const buttonHasError = errors[`TIME_SERIES_MONTHLY/${selectedSymbols[0]}`]
        if (!buttonHasError) {
            disabled = false
            isFavorite = tempUser.favorites.includes(selectedSymbols[0])
            isInWallet = tempUser.wallet.includes(selectedSymbols[0])
        }
    }

    const handleWalletClick = () => {
        // Add/remove from wallet
        console.log("wallet")
    }
    const handleFavoritesClick = () => {
        // Add/remove from favorites
        console.log("favorites")
    }
    return (
        <Box sx={{ display: "flex", gap: "1rem" }}>
            <ButtonControl text="Add to Wallet" errorText="Remove from Wallet" error={isInWallet} disabled={disabled} onClick={handleWalletClick} />
            <ButtonControl text="Add to Favorites" errorText="Remove from Favorites" error={isFavorite} disabled={disabled} onClick={handleFavoritesClick} />
        </Box>
    )
}

ButtonControls.propTypes = {
    selectedSymbols: PropTypes.arrayOf(PropTypes.string),
}

export default ButtonControls
