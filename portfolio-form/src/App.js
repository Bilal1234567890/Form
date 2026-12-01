import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import ChatForm from "./ChatForm";
import AdminPage from "./AdminPage";

function App() {
  return (
    <BrowserRouter basename="/Form">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/form" element={<ChatForm />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;