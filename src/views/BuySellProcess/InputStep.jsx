import { Box, TextField, Typography } from "@mui/material"
import React, { memo } from "react"
import DropDownSelect from "../../components/DropDowns/DropDownSelect"
import BankAccountCard from "./BankAccountCard"
import { accountType } from "./userBankAccountsFake"

const InputStep = ({ params: { bankAccount, userBankAccounts, handleBankAccountChange, shares, errorText, companyData, sharePrice, allSharesAmount, handleSharesChange } }) => {
    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <DropDownSelect
                key="Your Accounts"
                label="Your Accounts"
                value={bankAccount.accountId}
                options={userBankAccounts}
                onSelect={handleBankAccountChange}
                CustomComponent={BankAccountCard}
            />

            <TextField
                id="number-of-shares"
                variant="outlined"
                type="number"
                value={shares}
                error={!!errorText}
                label="Shares"
                placeholder="Number of shares"
                helperText={errorText}
                onChange={(e) => handleSharesChange(e.target.value)}
            />
            <Typography
                color={errorText ? "error" : "primary"}
                variant="caption"
            >{`${shares} * ${sharePrice} ${companyData.Currency} = ${allSharesAmount} ${companyData.Currency}`}</Typography>
        </Box>
    )
}

InputStep.propTypes = {
    params: accountType,
}

export default memo(InputStep)
