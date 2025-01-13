import PropTypes from "prop-types"

const userBankAccountsFake = [
    {
        key: "ACC123456789",
        accountId: "ACC123456789",
        accountHolderName: "Teodor Todorov",
        bankName: "First National Bank",
        accountType: "Checking",
        balance: 1250.75,
        currency: "USD",
    },
    {
        key: "ACC987654321",
        accountId: "ACC987654321",
        accountHolderName: "Teodor Todorov",
        bankName: "Global Trust Bank",
        accountType: "Savings",
        balance: 9450.5,
        currency: "USD",
    },
    {
        key: "ACC564738291",
        accountId: "ACC564738291",
        accountHolderName: "Teodor Todorov",
        bankName: "Pioneer Credit Union",
        accountType: "Checking",
        balance: 320.0,
        currency: "USD",
    },
    {
        key: "ACC847362915",
        accountId: "ACC847362915",
        accountHolderName: "Teodor Todorov",
        bankName: "Union Bank",
        accountType: "Savings",
        balance: 15000.0,
        currency: "USD",
    },
    {
        key: "ACC192837465",
        accountId: "ACC192837465",
        accountHolderName: "Teodor Todorov",
        bankName: "Capital Bank",
        accountType: "Checking",
        balance: 540.1,
        currency: "USD",
    },
]

export const accountType = PropTypes.shape({
    key: PropTypes.string,
    accountId: PropTypes.string,
    accountHolderName: PropTypes.string,
    bankName: PropTypes.string,
    accountType: PropTypes.string,
    balance: PropTypes.number,
    currency: PropTypes.string,
})

export default userBankAccountsFake
