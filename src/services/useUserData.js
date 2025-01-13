import { useContext, useEffect, useState } from "react"
import { AppContext } from "../state/app.context"
import { getUserDataForProfile } from "./users.service"

const useUserData = () => {
    const { user } = useContext(AppContext)
    const [loading, setLoading] = useState(true)
    const [userData, setUserData] = useState(null)

    useEffect(() => {
        if (user) {
            const fetchData = async () => {
                setLoading(true)
                const data = await getUserDataForProfile(user.uid)
                const userData = data ? data[user.uid] : null
                if (!userData.wallet) userData.wallet = []
                if (!userData.favorites) userData.favorites = []

                setUserData(userData)
                setLoading(false)
            }
            fetchData()
        }
    }, [user])
    return { userData, loading }
}

export default useUserData
