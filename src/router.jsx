import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            { index: true, element: <CharactersPage /> },
            { path: 'character/:id', element: <CharacterDetail />},
            { path: '*', element: <NotFound />}
        ]
    }
])

export default router;