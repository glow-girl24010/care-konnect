import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Layout from "@/components/layout/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Notfound from "./pages/Notfound";
import Product from "./pages/Product";

function App() {
  const navList = [
    { path: "/about", element: <About /> },
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/contact",
      element: <Contact />,
    },
    {
      path: "/Product",
      element: <Product />,
    },
  ];
  const authRoutes = [
    { path: "/login", element: <Login /> },
    { path: "/signup", element: <Signup /> },
    { path: "*", element: <Notfound /> },

  ];

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {navList.map((r, idx) => (
          <Route key={idx} path={r.path} element={r.element} />
        ))}
      </Route>
      {authRoutes.map((r, idx) => (
        <Route key={idx} path={r.path} element={r.element} />
      ))}
    </Routes>
  );
}
export default App;
