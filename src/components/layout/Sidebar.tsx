import { NavLink } from "react-router-dom";
import { Package, Tags, LayoutDashboard } from "lucide-react";

export function Sidebar() {
  const link = "flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-muted transition";
  const active = "bg-muted font-medium";
  return (
    <aside className="w-64 border-r bg-white p-4 flex flex-col">
      <div className="text-2xl font-semibold mb-6">ShopSense</div>

      <nav className="space-y-1">
        <NavLink to="/" className={({isActive}) => `${link} ${isActive ? active : ""}`}>
          <LayoutDashboard className="h-4 w-4" /> Dashboard
        </NavLink>
        <NavLink to="/products" className={({isActive}) => `${link} ${isActive ? active : ""}`}>
          <Package className="h-4 w-4" /> Produtos
        </NavLink>
        <NavLink to="/categories" className={({isActive}) => `${link} ${isActive ? active : ""}`}>
          <Tags className="h-4 w-4" /> Categorias
        </NavLink>
      </nav>

      <div className="mt-auto text-xs text-muted-foreground">v0.1</div>
    </aside>
  );
}
export default Sidebar

// import AsideButton from "../AsideButton"
// import AsideFooter from "../AsideFooter"

// function Asidebar() {
//     return (
//         <aside className="asidebar">
//             <h1>Logo</h1>
//             <div className="aside-sections">
//                 <div>
//                     <h4>Geral</h4>
//                     <AsideButton />
//                 </div>
//                 <div>
//                     <h4>Categorias</h4>
//                     <AsideButton />
//                 </div>
//                 <div>
//                     <h4>Produtos</h4>
//                     <AsideButton />
//                 </div>
//             </div>
//             <AsideFooter/>
//         </aside>
//     )
// }

// export default Asidebar