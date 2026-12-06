import { Navigate, Route, Routes } from "react-router-dom";
import { ChatProvider } from "../../../Context/ChatContext";
import { Menu } from "../Menu/Menu";
import { Home } from "../../PagesArea/Home/Home";
import { About } from "../../PagesArea/About/About";
import { PageNotFound } from "../../PagesArea/PageNotFound/PageNotFound";
import "./Layout.css";

export function Layout() {
    return (
        <ChatProvider>
            <div className="Layout">
                <header>
                    <Menu />
                </header>
                <main>
                    <Routes>
                        <Route path="/" element={<Navigate to="/home" />} />
                        <Route path="/home" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="*" element={<PageNotFound />} />
                    </Routes>
                </main>
            </div>
        </ChatProvider>
    );
}
