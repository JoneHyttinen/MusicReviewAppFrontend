import { createBrowserRouter } from "react-router";
import App from "./App.tsx";
import HomePage from "../features/pages/HomePage.tsx";
import AlbumList from "../features/albums/pages/AlbumList.tsx";
import ArtistList from "../features/artists/pages/ArtistList.tsx";
import NotFoundPage from "../features/pages/NotFoundPage.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "albums",
        element: <AlbumList />,
      },
      {
        path: "artists",
        element: <ArtistList />,
      },
    ],
  },
]);
