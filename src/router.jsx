import { createBrowserRouter } from 'react-router-dom'
import { CharactersPage } from './pages/CharactersPage'
import Layout from './components/Layout'
import { CharacterDetail } from './pages/CharacterDetail'
import { NotFound } from './pages/NotFound'
import { MainPage } from './pages/MainPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <MainPage /> },
      { path: 'characters', element: <CharactersPage /> },
      { path: 'character/:id', element: <CharacterDetail /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router
