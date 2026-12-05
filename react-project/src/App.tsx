import { Route, Routes } from "react-router";
import ConditionalRender from "./components/ConditionalRender";
import EventHandling from "./components/EventHandling";
import FormCreateStudent from "./components/FormCreateStudent";
import Home from "./components/Home";
import ListRender from "./components/ListRender";
import Product from "./components/Product";
import StateComponent from "./components/StateComponent";
import Students from "./components/Students";
import FormUpdateStudent from "./components/FormUpdateStudent";
import Register from "./components/Register";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/state" element={<StateComponent />} />
        <Route path="/conditional" element={<ConditionalRender />} />
        <Route path="/list" element={<ListRender />} />
        <Route path="/event" element={<EventHandling />} />
        <Route path="/create-student" element={<FormCreateStudent />} />
        <Route path="/students" element={<Students />} />
        <Route path="/update-student/:id" element={<FormUpdateStudent />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}

export default App;
