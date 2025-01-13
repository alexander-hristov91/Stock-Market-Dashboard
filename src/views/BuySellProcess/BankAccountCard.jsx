import React, { memo } from "react"
import DataCard from "../../components/DataCard/DataCard"
import { accountType } from "./userBankAccountsFake"

const BankAccountCard = ({ params: { key, accountId, accountHolderName, bankName, accountType, balance, currency } }) => {
    const entries = [{ key, label: "", value: `${accountId}: ${balance} ${currency}` }]

    return <DataCard label="" entries={entries} />
}

BankAccountCard.propTypes = {
    params: accountType,
}

export default memo(BankAccountCard)
