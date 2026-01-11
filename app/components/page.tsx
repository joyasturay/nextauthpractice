"use client"
import {signIn,signOut,useSession} from "next-auth/react"
export default function AppBar() {
   const session=useSession()
    return (
        <div>
            <button onClick={() => signIn()}>Login</button>
            <button onClick={() => signOut()}>LogOut</button>
             {JSON.stringify(session)}
        </div>
    )
}