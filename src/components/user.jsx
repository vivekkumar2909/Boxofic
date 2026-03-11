import React, { useEffect, useState } from 'react'
import solve from '../utils/api';

export default function user() {

    const [user, setUser] = useState();

    useEffect(() => {
        setUser(solve);
    })

    return (
        <div>user data will show here only</div>
    )
}
