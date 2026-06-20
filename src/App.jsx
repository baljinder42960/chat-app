import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { useSelector } from "react-redux";
import AuthPage from "./pages/AuthPage.jsx";
import ChatPage from "./pages/ChatPage.jsx";

function App() {
  const { user } = useSelector((state) => state.auth);
  const theme = useSelector((state) => state.ui.theme);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) return <SplashScreen />;

  return (
    <Routes>
      <Route path="/join" element={user ? <Navigate to="/chat" replace /> : <AuthPage />} />
      <Route path="/chat" element={user ? <ChatPage /> : <Navigate to="/join" replace />} />
      <Route path="*" element={<Navigate to={user ? "/chat" : "/join"} replace />} />
    </Routes>
  );
}

function SplashScreen() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0b141a] text-white">
      <div className="animate-slide-up text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#25d366] shadow-[0_24px_80px_rgba(37,211,102,0.35)]">
          <MessageCircle size={48} strokeWidth={2.4} />
        </div>
        <h1 className="mt-6 text-3xl font-semibold">ChatRoom</h1>
        <p className="mt-2 text-sm text-[#aebac1]">Private two-person messaging</p>
      </div>
    </main>
  );
}

export default App;
