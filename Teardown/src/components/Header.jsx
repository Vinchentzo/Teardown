import { Link } from 'react-router-dom'


export default function Header() {
    return (
        <header className="bg-white shadow">
            <div className="container mx-auto p-4 flex items-center justify-between">
                <div>
                <Link to="/" className="text-2xl md:text-2xl font-bold">Teardown</Link>
                </div>
            </div>
        </header>
    )
}