import dotenv from "dotenv"
const config = dotenv.config().parsed

export const TEO_SECRET_KEY = config ? config.TEO_SECRET_KEY : null
export const ALEX_SECRET_KEY = config ? config.ALEX_SECRET_KEY : null
