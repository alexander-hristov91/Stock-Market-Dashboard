import React, { memo } from "react"
import { DECIMAL_PRECISION } from "../../app/constants"
import DataCard from "../../components/DataCard/DataCard"
import { getPercentageTaxAmount } from "./calculate"
import { accountType } from "./userBankAccountsFake"

const Details = ({ params: { shares, companyData, bankAccount, sharePrice, allSharesAmount, buySell } }) => {
    const fixedTax = 10
    const percentageTax = 5
    const percentageTaxAmount = getPercentageTaxAmount(allSharesAmount, percentageTax)

    let totalAmount = 0
    if (buySell === "BUY") {
        totalAmount = (Number(allSharesAmount) + Number(percentageTaxAmount) + Number(fixedTax)).toFixed(DECIMAL_PRECISION)
    } else {
        totalAmount = (Number(allSharesAmount) - Number(percentageTaxAmount) + Number(fixedTax)).toFixed(DECIMAL_PRECISION)
    }

    const entries = [
        { key: "1", size: 7, label: "Company name:", value: companyData.Name },
        { key: "2", size: 7, label: "Stock Price:", value: sharePrice },
        { key: "3", size: 7, label: "Shares:", value: shares },
        { key: "4", size: 7, label: "Total Amount Before tax:", value: allSharesAmount },
        { key: "5", size: 7, label: "%Tax:", value: `${percentageTaxAmount}${companyData.Currency} (${percentageTax}%)` },
        { key: "6", size: 7, label: "Fixed Tax:", value: `${fixedTax}${companyData.Currency}` },
        { key: "7", size: 7, label: "Total Amount:", value: `${totalAmount}${companyData.Currency}` },
        { key: "8", size: 7, label: "Account:", value: `${bankAccount.accountId}` },
        { key: "9", size: 7, label: "Available funds:", value: `${bankAccount.balance}${bankAccount.currency}` },
    ]
    return <DataCard label="Details" entries={entries} />
}

Details.propTypes = {
    params: accountType,
}

export default memo(Details)
