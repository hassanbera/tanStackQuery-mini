import './App.css'
import WithoutQuery from './components/WithoutQuery'
import WithQuery from './components/WithQuery'

const App = () => {
    return (
        <div className='app'>
            <h1 className="main-title">
                ⚛️ React vs TanStack Query
            </h1>
            <p className="subtitle">
                Aynı API çağrısı - İki farklı yaklaşım
            </p>

            <div className='comparison-container'>
                <div className='column'>
                    <h2>❌ useEffect + fetch</h2>
                    <WithoutQuery />
                </div>
                <div className='column'>
                    <h2>✅ TanStack Query</h2>
                    <WithQuery />
                </div>
            </div>
        </div>
    )
}

export default App;