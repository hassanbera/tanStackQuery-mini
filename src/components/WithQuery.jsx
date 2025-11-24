import {useQuery} from '@tanstack/react-query'

const WithQuery = () => {
    const {data, isLoading, error} = useQuery({
        queryKey: ['users'],
        queryFn: async () => {
            const response = await fetch('https://jsonplaceholder.typicode.com/users')

            if(!response.ok) {
                throw new Error('Veri çekilemedi!')
            }
            return response.json()
        },
    })

    if(isLoading) {
        return <div className='loading'>Yükleniyor...</div>
    }

    if(error) {
        return <div className='error'>❌ Hata: {error.message}</div>
    }

    return (
        <ul className='user-list'>
            {data?.map((user) => (
                <li key={user.id} className='user-item'>
                    <div className='user-name'>{user.name}</div>
                    <div className='user-email'>📧 {user.email}</div>
                    <div className='user-company'>🏢 {user.company.name}</div>
                </li>
            ))}
        </ul>
    )
}

export default WithQuery