import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Partners from "./components/Partners";
import About from "./components/About";
import Process from "./components/Process";
import Leads from "./components/Leads";
import Jobs from "./components/Jobs";
import Stats from "./components/Stats";
import Learn from "./components/Learn";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import { Container } from "@mui/material";

import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Container maxWidth={false} >
        <HeroSection />
        <Partners />
        <About />
        <Process />
        <Leads />
        <Jobs />
        <Stats />
        <Learn />
        <Testimonials />
        <Newsletter />
      </Container>
      <Footer />
    </>
  );
}

export default App;
