import { Outlet } from 'react-router-dom'

export default function PublicLayout(){
    return (
        <div className="relative min-h-screen bg-white font-body text-ucc-slate overflow-x-hidden">
            <Outlet />
        </div>
    )
}