import { Route, Routes } from "react-router";
import { Container } from "./components/Container";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";

export function App() {
  return (
    <>
      <Container className="pt-6 sm:pt-8 md:pt-10 lg:pt-16 xl:pt-24">
        <Navbar />
      </Container>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </>
  );
}
