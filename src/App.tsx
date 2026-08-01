import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { CartProvider } from "./context/CartContext";
import { FavoritesProvider } from "./context/FavoritesContext";

import Onboarding from "./pages/Onboarding";
import Login from "./pages/Login";
import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import TableBooking from "./pages/TableBooking";
import Confirmation from "./pages/Confirmation";
import OrderTracking from "./pages/OrderTracking";
import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
	const { pathname } = useLocation();
	useEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);
	return null;
}

export default function App() {
	return (
		<BrowserRouter>
			<CartProvider>
				<FavoritesProvider>
					<ScrollToTop />
					<Routes>
						<Route path="/onboarding" element={<Onboarding />} />
						<Route path="/login" element={<Login />} />
						<Route path="/" element={<Home />} />
						<Route path="/about" element={<About />} />
						<Route path="/menu" element={<Menu />} />
						<Route path="/booking" element={<TableBooking />} />
						<Route path="/cart" element={<Cart />} />
						<Route path="/confirmation" element={<Confirmation />} />
						<Route path="/order/:id/tracking" element={<OrderTracking />} />
						<Route path="/search" element={<Search />} />
						<Route path="/favorites" element={<Favorites />} />
						<Route path="/dashboard" element={<Dashboard />} />
						<Route path="/dashboard/:tab" element={<Dashboard />} />
						<Route path="*" element={<NotFound />} />
					</Routes>
				</FavoritesProvider>
			</CartProvider>
		</BrowserRouter>
	);
}
