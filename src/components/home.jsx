import React, { useState } from 'react'

export default function Home() {

    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [userType, setUserType] = useState();

    return (
        <>
            <input type='email' placeholder='enter your email' value={email} onChange={(e) => { setEmail(e.target.value) }} />
            <input type='password' placeholder='enter your password' value={password} onChange={(e) => { setPassword(e.target.value) }} />
            <input type='text' placeholder='enter the type of user like admin , manager, user' value={userType} onChange={(e) => { setUserType(e.target.value) }} />

            <a href={userType}>Login</a>

        </>
    )
}
