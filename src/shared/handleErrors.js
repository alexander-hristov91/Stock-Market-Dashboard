/**
 * The critical error will always be 1, because every time a try/catch catches an error it will end the code execution and return the error.
 */
export const formatCriticalError = (criticalErrorArray) => (criticalErrorArray ? JSON.stringify(criticalErrorArray[0]) : {})

/**
 * All Errors must be have message, key and severity ('error' | 'info' | 'success' | 'warning')
 */
export const formatPartialErrors = (partialErrorsArray) => {
    if (!partialErrorsArray) return {}
    return partialErrorsArray.reduce((acc, error) => {
        const { params } = error
        // The point of this key is to be predictably generated, so any other place of the app, could recreate it and monitor for that error key
        // Look at DataTable / Cells / ActionCell
        const key = Object.values(params).join("/")
        // 'error' | 'info' | 'success' | 'warning'
        acc[key] = { key, severity: "error", ...error }
        return acc
    }, {})
}

export const organizeErrors = (errors) => {
    return errors.reduce((acc, error) => {
        // Every type of error will create it's own key with value, the error
        if (acc[error.type]) {
            acc[error.type].push(error)
        } else {
            acc[error.type] = [error]
        }
        return acc
    }, {})
}
