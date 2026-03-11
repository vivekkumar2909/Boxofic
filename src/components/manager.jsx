import React, { useEffect, useState } from 'react'
import { useFetcher } from 'react-router-dom';
import solve from '../utils/api';

export default function manager() {

    const [manager, setManager] = useState();

    useEffect(() => {
        setManager(solve());
    })

    return (

        <>

            <div>manager</div>
            {manager.map((item) => (
                <div>
                    {item.user}
                </div>
            ))}
        </>



    )
}
