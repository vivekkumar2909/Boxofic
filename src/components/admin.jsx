import React, { useEffect, useState } from 'react'
import { useFetcher } from 'react-router-dom';
import solve from '../utils/api.js';

export default function Admin() {

    const [admin, setAdmin] = useState();

    useEffect(() => {
        const handleFetch = async () => {
            await fetch('https://dummyjson.com/users').
                then(res => res.json()).
                then(data => setAdmin(data));

            // console.log();
        }

        handleFetch();
    })

    console.log(admin);

    return (

        <>

            <div>admin</div>
            {admin.map((item) => (
                <div>
                    {item.user}
                </div>
            ))}
        </>



    )
}
