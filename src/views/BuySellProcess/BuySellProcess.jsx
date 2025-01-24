import { CircularProgress, Snackbar, Alert, Box, Button, Step, StepContent, StepLabel, Stepper, Typography } from "@mui/material"
import { useEffect, useMemo, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { updateUserWallet } from "../../services/users.service"
import useUserData from "../../services/useUserData"
import { useGetCompanyOverviewQuery } from "../../shared/dataApiSlice"
import { isSymbolValid } from "../../shared/validations"
import { evaluateData } from "./calculate"
import DetailsStep from "./DetailsStep"
import FinalizeStep from "./FinalizeStep"
import InputStep from "./InputStep"
import userBankAccountsFake from "./userBankAccountsFake"

export default function BuySellProcess() {
    let { symbol, buySell } = useParams()
    const [activeStep, setActiveStep] = useState(0)
    const [shares, setShares] = useState("")
    const [userBankAccounts, setUserBankAccounts] = useState(null)
    const [bankAccount, setBankAccount] = useState(null)
    const [agree, setAgree] = useState(false)
    const [alert, setAlert] = useState({ open: false, message: "", severity: "info" }) // Snackbar state

    const navigate = useNavigate()
    const { data: companyData, loading: loadCompanyOverview } = useGetCompanyOverviewQuery(symbol, { skip: !isSymbolValid(symbol) })
    const { userData, loading: loadingUserData } = useUserData()

    const { errorText, allSharesAmount, sharePrice } = useMemo(() => {
        if (symbol && shares && buySell && userData && companyData && bankAccount) {
            return evaluateData(symbol, shares, buySell, userData, companyData, bankAccount)
        }
        return { errorText: null, allSharesAmount: 0, sharePrice: 0 }
    }, [symbol, shares, buySell, userData, companyData, bankAccount])

    useEffect(() => {
        if (userData) {
            const accounts = userData.bankAccounts ? userData.bankAccounts : userBankAccountsFake
            setUserBankAccounts(accounts)
            setBankAccount(accounts[0])
        }
    }, [userData])

    const handleAlertClose = () => {
        setAlert({ ...alert, open: false })
    }

    const handleBankAccountChange = (id) => {
        const account = userBankAccounts.find(({ accountId }) => accountId === id)
        setBankAccount(account)
        setAgree(false)
    }

    const handleSharesChange = (shares) => {
        setShares(shares)
        setAgree(false)
    }

    const handleWalletClick = async () => {
        try {
            const timestamp = new Date().toISOString()
            const walletSymbol = userData.wallet.find(({ stock }) => stock === symbol)
            let updatedSymbol = null

            if (buySell === "BUY") {
                const newCount = walletSymbol ? Number(walletSymbol.shares) + Number(shares) : Number(shares)
                updatedSymbol = { stock: symbol, shares: newCount, addedAt: timestamp, price: sharePrice }
            } else {
                const newCount = Number(walletSymbol.shares) - Number(shares)
                if (newCount > 0) {
                    updatedSymbol = { ...walletSymbol, shares: newCount, soldAt: timestamp, price: sharePrice }
                }
            }

            const updatedWallet = userData.wallet.filter(({ stock }) => stock !== symbol)
            if (updatedSymbol) updatedWallet.push(updatedSymbol)

            await updateUserWallet(userData.uid, updatedWallet)
            const actionText = buySell === "BUY" ? "added to your wallet!" : "removed from your wallet!"
            setAlert({ open: true, message: `${symbol} successfully ${actionText}`, severity: "success" })
        } catch (error) {
            console.error(error)
            setAlert({ open: true, message: "Failed to update wallet. Please try again later.", severity: "error" })
        }
    }

    const handleNext = async (stepIndex) => {
        if (stepIndex === 1) {
            await handleWalletClick()
        }
        if (stepIndex === 2) {
            navigate("/wallet")
        }
        setActiveStep((prevActiveStep) => prevActiveStep + 1)
    }

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1)
    }

    const onAgreeClick = (checked) => {
        setAgree(checked)
    }

    const steps =
        buySell === "BUY"
            ? [
                  { label: `Buy ${symbol} shares`, step: "input", nexButtonText: "Continue" },
                  { label: "Approve details", step: "details", nexButtonText: "BUY" },
                  { label: "Review", step: "summary", nexButtonText: "Wallet" },
              ]
            : [
                  { label: `Sell ${symbol} shares`, step: "input", nexButtonText: "Continue" },
                  { label: "Approve details", step: "details", nexButtonText: "SELL" },
                  { label: "Review and finalize", step: "summary", nexButtonText: "Wallet" },
              ]

    if (loadingUserData || loadCompanyOverview || !bankAccount) {
        return (
            <Box>
                <Typography variant="body1">Loading User and Company Data...</Typography>
                <CircularProgress sx={{ display: "block", margin: "auto" }} />
            </Box>
        )
    }

    return (
        <Box sx={{ maxWidth: 400 }}>
            <Stepper activeStep={activeStep} orientation="vertical">
                {steps.map((step, index) => (
                    <Step key={step.label}>
                        <StepLabel optional={index === steps.length - 1 ? <Typography variant="caption">Last step</Typography> : null}>{step.label}</StepLabel>
                        <StepContent>
                            {step.step === "input" && (
                                <InputStep
                                    params={{
                                        bankAccount,
                                        userBankAccounts,
                                        handleBankAccountChange,
                                        shares,
                                        errorText,
                                        companyData,
                                        sharePrice,
                                        allSharesAmount,
                                        handleSharesChange,
                                    }}
                                />
                            )}
                            {step.step === "details" && (
                                <DetailsStep params={{ symbol, shares, buySell, companyData, bankAccount, sharePrice, allSharesAmount, agree, onAgreeClick }} />
                            )}
                            {step.step === "summary" && <FinalizeStep params={{ symbol, shares, buySell, companyData, bankAccount, sharePrice, allSharesAmount }} />}
                            <Box sx={{ mb: 2 }}>
                                <Button
                                    variant="contained"
                                    disabled={!!errorText || allSharesAmount === 0 || (step.step === "details" && !agree)}
                                    onClick={() => handleNext(index)}
                                    sx={{ mt: 1, mr: 1 }}
                                >
                                    {step.nexButtonText}
                                </Button>
                                {index !== 0 && step.step !== "summary" && (
                                    <Button onClick={handleBack} sx={{ mt: 1, mr: 1 }}>
                                        Back
                                    </Button>
                                )}
                            </Box>
                        </StepContent>
                    </Step>
                ))}
            </Stepper>

            {/* Snackbar for Alerts */}
            <Snackbar open={alert.open} autoHideDuration={4000} onClose={handleAlertClose} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
                <Alert onClose={handleAlertClose} severity={alert.severity} sx={{ width: "100%" }}>
                    {alert.message}
                </Alert>
            </Snackbar>
        </Box>
    )
}
