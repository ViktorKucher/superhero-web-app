import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Home, SuperheroCreatePage, SuperheroDetailPage, SuperheroEditPage} from "../pages";

export const AppRouter = () => {
  return <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/superheroes/:id" element={<SuperheroDetailPage />} />
      <Route path="/superheroes/create" element={<SuperheroCreatePage />} />
      <Route path="/superheroes/:id/edit" element={<SuperheroEditPage />} />
    </Routes>
  </BrowserRouter>;
};