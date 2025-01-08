import { get, set, ref, query, equalTo, orderByChild, update, getDatabase } from "firebase/database"
import { db } from "../config/firebase-config"

export const getUserByHandle = async (handle) => {
    const snapshot = await get(ref(db, `users/${handle}`))

    return snapshot.val()
}

export const createUserProfile = async (username, firstname, lastname, uid, email) => {
    const userProfile = {
        username,
        firstname,
        lastname,
        email,
        uid,
        createdOn: new Date().toString(),
        favorites: [],
        wallet: [],
    }

    // Store the user profile under the 'users' node
    await set(ref(db, `users/${uid}`), userProfile)
}

export const createUserHandle = async (handle, uid, email) => {
    const user = { handle, uid, email, createdOn: new Date().toString() }
    await set(ref(db, `users/${handle}`), user)
}

export const getUserDataForProfile = async (uid) => {
    const snapshot = await get(query(ref(db, "users"), orderByChild("uid"), equalTo(uid)))
    return snapshot.val()
}

export const getUserDataForHeader = async (uid) => {
    const snapshot = await get(query(ref(db, "users"), orderByChild("uid"), equalTo(uid)))
    const data = snapshot.val()
    return data ? Object.values(data)[0] : null // Return the first user object
}

export const updateUserData = async (uid, userData) => {
    const db = getDatabase() // Adjust for Firestore if using Firestore
    const userRef = ref(db, `users/${uid}`)
    await update(userRef, userData)
}

export const updateUserFavorites = async (uid, favorites) => {
    const userRef = ref(db, `users/${uid}`)
    await update(userRef, { favorites })
}

export const updateUserWallet = async (uid, wallet) => {
    const userRef = ref(db, `users/${uid}`)
    await update(userRef, { wallet })
}

export const fetchUserData = async (uid) => {
    const db = getDatabase()
    const userRef = ref(db, `users/${uid}`)
    const snapshot = await get(userRef)
    if (snapshot.exists()) {
        return snapshot.val() // Returns the user's data
    } else {
        console.error("No user data found!")
        return null
    }
}
