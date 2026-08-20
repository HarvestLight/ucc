import {Routes, Route} from 'react-router-dom'
import { publicRoutes } from './PublicRoutes'
import PublicLayout from '@/layouts/PublicLayout'
import AuthLayout from '@/layouts/AuthLayout'
import Login from '@/pages/public/Login'

export default function AppRoutes(){
    return (
        <Routes>
            <Route element={<PublicLayout/>}>
            {
                publicRoutes.map(item => (
                    <Route key={item.path} path={item.path} element={item.element} />
                ))
            }
            </Route>
            <Route element={<AuthLayout />} >
                <Route path="/login" element={<Login />} />
            </Route>
        </Routes>
    )
}