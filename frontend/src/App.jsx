import { Route, Routes } from "react-router";
import HomePage from "./pages/homePage";
import CreatePage from "./pages/createPage";
import NoteDetailPage from "./pages/notedetailPage";

const App = () => {
  return (
    <div className="relative h-full w-full">
      <div className="<div class=absolute inset-0 -z-10 h-full w-full items-center [background:radial-gradient(125%_125%_at_50%_30%,#000_45%,#63e_90%)]" >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/note/:id" element={<NoteDetailPage />} />
        </Routes>
      </div>
    </div>
  );
};
export default App;