import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductList from "../pages/Products/ProductList";
import ProductForm from "../pages/Products/ProductForm";
import UserList from "../pages/Users/UserList";
import UserForm from "../pages/Users/UserForm";
import Home from "../pages/Home";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/new" element={<ProductForm />} />
        <Route path="/products/:id" element={<ProductForm />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/users/new" element={<UserForm />} />
        <Route path="/users/:id" element={<UserForm />} />
      </Routes>
    </BrowserRouter>
  );
}
