import { CircularProgress } from "@mui/material"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Step from "@mui/material/Step"
import StepContent from "@mui/material/StepContent"
import StepLabel from "@mui/material/StepLabel"
import Stepper from "@mui/material/Stepper"
import Typography from "@mui/material/Typography"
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

/*
TODO:
fix styling
add documentation
commit
*/
export default function BuySellProcess() {
    let { symbol, buySell } = useParams()

    const [activeStep, setActiveStep] = useState(0)
    const [shares, setShares] = useState("")
    const [userBankAccounts, setUserBankAccounts] = useState(null)
    const [bankAccount, setBankAccount] = useState(null)

    const navigate = useNavigate()

    const [agree, setAgree] = useState(false)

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
            // Update Firebase with the updated wallet list
            const timestamp = new Date().toISOString() // Get the current time

            console.log("userData", userData)
            const walletSymbol = userData.wallet.filter(({ stock }) => stock === symbol)[0]
            let updatedSymbol = null
            if (buySell === "BUY") {
                let newCount = shares
                if (walletSymbol) {
                    newCount = Number(walletSymbol.shares) + Number(shares)
                }
                console.log("newCount", newCount)
                updatedSymbol = { stock: symbol, shares: newCount, addedAt: timestamp, price: sharePrice }
            } else {
                let newCount = Number(walletSymbol.shares) - Number(shares)

                if (newCount > 0) {
                    updatedSymbol = { ...walletSymbol, shares: newCount, price: sharePrice, soldAt: timestamp }
                }
            }
            const updatedWallet = userData.wallet.filter(({ stock }) => stock !== symbol)
            if (updatedSymbol) {
                updatedWallet.push(updatedSymbol)
            }

            console.log("updatedWallet", updatedWallet)

            await updateUserWallet(userData.uid, updatedWallet)
            const alertText = buySell === "BUY" ? "added to wallet!" : "removed from wallet!"
            alert(`${symbol} ${alertText}`)
        } catch (error) {
            console.error(error)
            alert("Failed to update wallet.")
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

    const buySteps = [
        { label: `Buy ${symbol} shares`, step: "input", nexButtonText: "Continue" },
        { label: "Approve details", step: "details", nexButtonText: "BUY" },
        { label: "Review", step: "summary", nexButtonText: "Wallet" },
    ]

    const sellSteps = [
        { label: `Sell ${symbol} shares`, step: "input", nexButtonText: "Continue" },
        { label: "Approve details", step: "details", nexButtonText: "SELL" },
        { label: "Review and finalize", step: "summary", nexButtonText: "Wallet" },
    ]

    const steps = buySell === "BUY" ? buySteps : sellSteps

    if (loadingUserData || loadCompanyOverview || !bankAccount) {
        return (
            <Box>
                <Typography variant="body1"> Loading User and Company Data </Typography>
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
                                <Box key={step.label}>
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
                                </Box>
                            )}
                            {step.step === "details" && (
                                <Box key={step.label}>
                                    <DetailsStep params={{ symbol, shares, buySell, companyData, bankAccount, sharePrice, allSharesAmount, agree, onAgreeClick }} />
                                </Box>
                            )}
                            {step.step === "summary" && (
                                <Box key={step.label}>
                                    <FinalizeStep params={{ symbol, shares, buySell, companyData, bankAccount, sharePrice, allSharesAmount }} />
                                </Box>
                            )}
                            <Box sx={{ mb: 2 }}>
                                <Button
                                    variant="contained"
                                    disabled={!!errorText || allSharesAmount === 0 || (step.step === "details" && !agree)}
                                    onClick={() => handleNext(index)}
                                    sx={{ mt: 1, mr: 1 }}
                                >
                                    {step.nexButtonText}
                                </Button>
                                {index !== 0 && step.step !== "summary" ? (
                                    <Button onClick={handleBack} sx={{ mt: 1, mr: 1 }}>
                                        Back
                                    </Button>
                                ) : null}
                            </Box>
                        </StepContent>
                    </Step>
                ))}
            </Stepper>
        </Box>
    )
}
