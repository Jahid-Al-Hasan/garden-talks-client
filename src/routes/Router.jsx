import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Error from "../components/Error/Error.jsx";
import Home from "../pages/Home/Home.jsx";
import Login from "../pages/Login/Login.jsx";
import Register from "../pages/Register/Register";
import Loading from "../components/Loading/Loading.jsx";
import ShareGardenTips from "../pages/ShareGardenTIps/ShareGardenTips.jsx";
import ProtectedRoute from "../provider/ProtectedRoute.jsx";
import BrowseTips from "../pages/BrowseTips/BrowseTips.jsx";
import TipDetails from "../pages/TipDetails/TipDetails.jsx";
import MyTIps from "../pages/MyTIps/MyTIps.jsx";
import ExploreGardeners from "../pages/ExploreGardeners/ExploreGardeners.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <Error />,
    children: [
      {
        index: true,
        loader: () =>
          fetch(
            "https://gardening-community-server-side.vercel.app/api/v1/events"
          ).then((res) => {
            if (!res.ok)
              throw new Response("Failed to load tips", { status: 404 });
            return res.json();
          }),
        Component: Home,
        hydrateFallbackElement: <Loading />,
      },
      { path: "login", Component: Login },
      { path: "register", Component: Register },
      {
        path: "explore-gardeners",
        loader: () =>
          fetch(
            "https://gardening-community-server-side.vercel.app/api/v1/allGardeners"
          ).then((res) => {
            if (!res.ok)
              throw new Response("Failed to load tips", { status: 404 });
            return res.json();
          }),
        Component: ExploreGardeners,
        hydrateFallbackElement: <Loading />,
      },
      {
        path: "share-tips",
        element: (
          <ProtectedRoute>
            <ShareGardenTips />
          </ProtectedRoute>
        ),
      },
      {
        path: "browse-tips",
        loader: () =>
          fetch(
            "https://gardening-community-server-side.vercel.app/api/v1/tips"
          ).then((res) => {
            if (!res.ok)
              throw new Response("Failed to load tips", { status: 404 });
            return res.json();
          }),
        Component: BrowseTips,
        hydrateFallbackElement: <Loading />,
      },
      {
        path: "tip-details/:id",
        loader: ({ params }) =>
          fetch(
            `https://gardening-community-server-side.vercel.app/api/v1/tip/${params.id}`
          ).then((res) => {
            if (!res.ok) {
              throw new Response("Not Found", { status: 404 });
            }
            return res.json();
          }),
        element: (
          <ProtectedRoute>
            <TipDetails />
          </ProtectedRoute>
        ),
        hydrateFallbackElement: <Loading />,
      },
      {
        path: "my-tips",
        element: (
          <ProtectedRoute>
            <MyTIps />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);

export default router;
