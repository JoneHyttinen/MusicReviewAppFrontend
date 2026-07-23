import { Navbar } from "../components/layout/Navbar";
import { Container } from "@mui/material";
import { Outlet } from "react-router";

export default function App() {
  return (
    <>
      <Navbar />
      <Container maxWidth="lg">
        <Outlet />
      </Container>
    </>
  );
}
