import { useState, useEffect } from "react";

function WithoutQuery() {

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true)
                const response = await fetch('https://jsonplaceholder.typicode.com/users')

                if(!response.ok) {
                    throw new Error('Veri çekilemedi')
                }
                const users = await response.json()
                setData(users);
                setError(null);
            } catch (error) {
                setError(error.message)
            }finally {
                setLoading(false)
            }
        }
        fetchUsers()
    }, [])

    if(loading) {
        return <div className="loading">Yükleniyor...</div>
    }

    if(error){
        return <div className="error">❌ Hata: {error}</div>
    }

    return (
        <ul className="user-list">
            {data?.map((user) => (
                <li key={user.id} className="user-item">
                    <div className="user-name">{user.name}</div>
                    <div className="user-email">{user.email}</div>
                    <div className="user-company">{user.company.name}</div>
                </li>
            ))}
        </ul>
    )
}

export default WithoutQuery;