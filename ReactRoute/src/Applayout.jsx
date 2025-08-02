import { Outlet } from "react-router";
import { Footer } from "./layout/footer";
import { Header } from "./layout/header";
import ScrollToTop from "./ScrollToTop"; // 👈 Import it

export const Applayout = () => {
    return (
        <>
            <ScrollToTop /> {/* 👈 Ensures page scrolls to top on every route change */}
            <Header />
            <Outlet />
            <Footer />
        </>
    );
};
