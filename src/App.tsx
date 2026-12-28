import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import Layout from "./pages/Layout";
import Profile from "./pages/Profile/Profile";
import Authorization from "./Auth/Authorization";
import { Toaster } from "react-hot-toast";
import Login from "./Auth/Login";
import Signup from "./Auth/Signup";
import Feed from "./pages/Feed/Feed";
import { AuthContextProvider } from "./Context/AuthContext";
import { ProtectedRouting } from "./ProtectedRoute/ProtectedRouting";
import UserLayout from "./pages/UserLayout/UserLayout";
import PostDetails from "./pages/PostDetails/PostDetails";
import NotFound from "./components/NotFound/NotFound";
import { AuthProtectedRoute } from "./ProtectedRoute/AuthProtectedRoute";
import { UserDataProvider } from "./Context/UserDataContext";
import Notifications from "./pages/Notifications/NotificationComponent";
import ChangePassword from "./pages/Setting/ChangePassword";
import UserProfile from "./pages/Posts/UserProfile";
// import { Offline, Online } from "react-detect-offline";
function App() {
  const Router = createBrowserRouter(
    [
      {
        path: "/",
        element: <Navigate to="/auth/login" replace />,
      },
      {
        path: "auth",
        element: (
          <AuthProtectedRoute>
            <Authorization />
          </AuthProtectedRoute>
        ),
        children: [
          { index: true, element: <Login /> },
          { path: "login", element: <Login /> },
          { path: "signup", element: <Signup /> },
          {
            path: "*",
            element: <NotFound />,
          },
        ],
      },
      {
        path: "dashboard",
        element: (
          <ProtectedRouting>
            <Layout />
          </ProtectedRouting>
        ),
        children: [
          {
            index: true,
            element: <Feed />,
          },

          {
            path: "feed",
            element: <Feed />,
          },
          {
            path: "*",
            element: <NotFound />,
          },
        ],
      },
      {
        path: "user",
        element: (
          <ProtectedRouting>
            <UserLayout />
          </ProtectedRouting>
        ),
        children: [
          { path: "setting", element: <ChangePassword /> },
          { path: "postdetails/:postId", element: <PostDetails /> },
          { path: "profile", element: <Profile /> },
          { path: "profile/:userId", element: <UserProfile /> },
          { path: "notifications", element: <Notifications /> },
          {
            path: "*",
            element: <NotFound />,
          },
        ],
      },
    ],
    {
      basename: "/React-Social-APP",
    },
  );

  return (
    <>
      {/* <div>
        <Online>
          {" "}
          <div className="fixed top-1/3 inset-e-0 p-3 bg-green-50 text-green-600 rounded-xl">
            <p>You are online</p>
          </div>
        </Online>

        <Offline>
          <div className="fixed top-1/3 inset-e-0 p-3 bg-red-50 text-red-600 rounded-xl">
            <p>your are offline</p>
          </div>
        </Offline>
      </div> */}
      <AuthContextProvider>
        <UserDataProvider>
          <Toaster />
          <RouterProvider router={Router} />
        </UserDataProvider>
      </AuthContextProvider>
    </>
  );
}

export default App;
