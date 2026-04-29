import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../layouts/AdminLayout";
import VendorLayout from "../layouts/VendorLayout";
import Home from "../pages/public/Home";
import Products from "../modules/products/Products";
import Checkout from "../pages/public/Checkout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminVendors from "../pages/admin/AdminVendors";
import VendorDashboard from "../pages/vendor/VendorDashboard";
import VendorProducts from "../pages/vendor/VendorProducts";
import NotFoundPage from "../pages/public/NotFound";

const router = createBrowserRouter([
    {
        path: "/",
        element: <PublicLayout />,
        children: [
            { path: "/", element: <Home /> },
            { path: "/products", element: <Products /> },
            { path: "/products/:id", element: <Products /> },
            { path: "/vendors", element: <div style={{ padding: '4rem 5%' }}><h1>Top Vendors</h1></div> },
            { path: "/categories", element: <div style={{ padding: '4rem 5%' }}><h1>Browse Categories</h1></div> },
            { path: "/offers", element: <div style={{ padding: '4rem 5%' }}><h1>Special Offers</h1></div> },
            { path: "/checkout", element: <Checkout /> },
            { path: "/profile", element: <ProtectedRoute><div style={{ padding: '4rem 5%' }}><h1>My Account</h1></div></ProtectedRoute> },
            { path: "/wishlist", element: <ProtectedRoute><div style={{ padding: '4rem 5%' }}><h1>My Wishlist</h1></div></ProtectedRoute> },
        ]
    },
    {
        path: "/adminDashboard",
        element: (
            <ProtectedRoute role="admin">
                <AdminLayout />
            </ProtectedRoute>
        ),
        children: [
            { index: true, element: <AdminDashboard /> },
            { path: "vendors", element: <AdminVendors /> },
            { path: "products", element: <Products /> }, // Admin can also use the same component
            { path: "orders", element: <div><h2>Platform Orders</h2></div> },
        ]
    },
    {
        path: "/vendorDashboard",
        element: (
            <ProtectedRoute role="vendor">
                <VendorLayout />
            </ProtectedRoute>
        ),
        children: [
            { index: true, element: <VendorDashboard /> },
            { path: "products", element: <Products /> }, // Vendor can also use the same component
            { path: "orders", element: <div><h2>Shop Orders</h2></div> },
        ]
    },
    {
        path: "*",
        element: <NotFoundPage />,
    },
]);

const AppRoutes = () => {
    return <RouterProvider router={router} />;
};

export default AppRoutes;