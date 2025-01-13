import { Box, Typography } from "@mui/material"
import React, { memo } from "react"
import Details from "./Details"
import { accountType } from "./userBankAccountsFake"

const FinalizeStep = ({ params: { symbol, shares, buySell, companyData, bankAccount, sharePrice, allSharesAmount } }) => {
    return (
        <Box sx={{ width: "500px", height: "500px" }}>
            <Typography variant="h5">Success</Typography>
            <Typography>{`You ${buySell === "BUY" ? "bought" : "sold"} ${shares} shares of ${symbol} stock.`}</Typography>
            <Details params={{ shares, companyData, bankAccount, sharePrice, allSharesAmount, buySell }} />
            <Typography variant="h5">Go to your Wallet and view your purchase</Typography>
        </Box>
    )
}

FinalizeStep.propTypes = {
    params: accountType,
}

export default memo(FinalizeStep)
