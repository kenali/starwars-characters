import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PeopleList } from "./components/PeopleList";
import Layout from "./layout";
import { PersonPage } from "./components/PersonPage";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<PeopleList />} />
          <Route path="/people/:id" element={<PersonPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
