import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Navigation from './components/Navigation/Navigation';
import { Create } from './pages/Create.page';
import { Home } from './pages/Home.page';


const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigation />,
    children: [
        { index: true, element: <Home /> },
        { path: 'create', element: <Create />}
    ]
  },
]);

export function Router() {
  return <RouterProvider router={router} />
}