import { Routes, Route, Navigate } from "react-router-dom";
import { Shell } from "@/components/layout/Shell";
import Dashboard from "@/pages/Dashboard";
import ProductsPage from "@/pages/Products";
import CategoriesPage from "@/pages/Categories";

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}


// import Home from "./pages/Home"



// function App() {


//   return (
//     <>
//       <Home/>
//     </>
//   )
// }

// export default App
