import { Box, Checkbox, Typography } from "@mui/material"
import React, { memo } from "react"
import { Link } from "react-router-dom"
import Details from "./Details"
import { accountType } from "./userBankAccountsFake"

const DetailsStep = ({ params: { symbol, shares, buySell, companyData, bankAccount, sharePrice, allSharesAmount, agree, onAgreeClick } }) => {
    const handleAgreeClick = (event) => {
        onAgreeClick(event.target.checked)
    }

    return (
        <Box sx={{ width: "500px", height: "500px" }}>
            <Typography variant="h5">Details of the Operation</Typography>
            <Typography>{`You are about to ${buySell} ${symbol} stock.`}</Typography>
            <Details params={{ shares, companyData, bankAccount, sharePrice, allSharesAmount, buySell }} />

            <Box sx={{ display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "center", gap: "5px" }}>
                <Checkbox checked={agree} onClick={handleAgreeClick} />
                <Typography>{`Agree to the`}</Typography>
                <Link href="#">Terms of service</Link>
            </Box>
        </Box>
    )
}

DetailsStep.propTypes = {
    params: accountType,
}

export default memo(DetailsStep)
