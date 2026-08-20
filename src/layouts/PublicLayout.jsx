import Navbar from '@/components/public/layout/Navbar'
import Footer from '@/components/public/layout/Footer'
import { Outlet } from 'react-router-dom'

export default function PublicLayout(){
    return (
        <div className="relative min-h-screen bg-white font-body text-ucc-slate overflow-x-hidden">
            <Navbar />
            <Outlet />
            <Footer />
        </div>
    )
}