import { Route } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

import Home from '@/pages/public/Home';
import About from '@/pages/public/About';
import Activities from '@/pages/public/Activites';
import Documentations from '@/pages/public/Documentations';
import Programs from '@/pages/public/Programs';
import Esport from '@/pages/public/Esport';
import Robotika from '@/pages/public/Robotika';
import Web from '@/pages/public/Web';
import Projects from '@/pages/public/Projects';
import Login from '@/pages/public/Login';

export const publicRoutes = [
  { path: "/", element: <Home /> },
  { path: "/about", element: <About /> },
  { path: "/programs", element: <Programs /> },
  { path: "/programs/esport", element: <Esport /> },
  { path: "/programs/robotika", element: <Robotika /> },
  { path: "/programs/web", element: <Web /> },
  { path: "/activities", element: <Activities /> },
  { path: "/documentations", element: <Documentations /> },
  { path: "/projects", element: <Projects /> },
  { path: "/login", element: <Login /> },
];