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
    }

    // Store the user profile under the 'users' node
    await set(ref(db, `users/${uid}`), userProfile)
}

export const createUserHandle = async (handle, uid, email) => {
    const user = { handle, uid, email, createdOn: new Date().toString() }
    await set(ref(db, `users/${handle}`), user)
}

export const getUserData = async (uid) => {
    const snapshot = await get(query(ref(db, "users"), orderByChild("uid"), equalTo(uid)))
    return snapshot.val()
}

export const updateUserData = async (uid, userData) => {
    const userRef = ref(db, `users/${uid}`) // Update the path based on the username
    await update(userRef, {
        username: userData.username,
        firstname: userData.firstname,
        lastname: userData.lastname,
    })
}

export const updateUserFavorites = async (uid, favorites) => {
    const userRef = ref(db, `users/${uid}`)
    await update(userRef, { favorites })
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
