import { DECIMAL_PRECISION } from "../../app/constants"

const getSharePrice = (companyData) => (Number(companyData.MarketCapitalization) / Number(companyData.SharesOutstanding)).toFixed(DECIMAL_PRECISION)

const getUserSharesOfSymbol = (symbol, userData) => {
    const userHasStocks = userData && userData.wallet && userData.wallet.length > 0
    let ownedShares = 0
    if (userHasStocks) {
        ownedShares = userData.wallet.filter(({ stock }) => stock === symbol)[0].shares
    }
    return ownedShares
}

const getAvailableShares = (buySell, userData, companyData, symbol) => {
    if (buySell === "SELL") {
        return getUserSharesOfSymbol(symbol, userData)
    }
    return companyData.SharesOutstanding
}

export const evaluateData = (symbol, shares, buySell, userData, companyData, bankAccount) => {
    const inputShares = Number(shares)

    const sharePrice = getSharePrice(companyData)

    const availableShares = getAvailableShares(buySell, userData, companyData, symbol)

    let errorText = null

    const allSharesAmount = (Number(sharePrice) * Number(inputShares)).toFixed(DECIMAL_PRECISION)

    if (inputShares > 0 && Number(availableShares) < inputShares) {
        // too many shares
        errorText = `You exceeded the amount (${availableShares}) of available shares!`
    } else if (buySell == "BUY" && inputShares > 0 && Number(bankAccount.balance) < Number(allSharesAmount)) {
        // not enough money
        errorText = "You exceeded your available funds!"
    }

    return { errorText, availableShares, inputShares, allSharesAmount, sharePrice }
}

export const getPercentageTaxAmount = (total, percentageTax) => {
    return ((Number(total) / 100) * Number(percentageTax)).toFixed(DECIMAL_PRECISION)
}
