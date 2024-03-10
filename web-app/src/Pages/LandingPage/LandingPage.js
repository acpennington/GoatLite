import * as React from "react";

import Divider from "@mui/material/Divider";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Features from "./components/Features";
import FAQ from "./components/FAQ";
import GenericPage from "../../SharedComponents/GenericPage/GenericPage";

export default function LandingPage() {
   return (
      <GenericPage>
         <Hero />
         <Features />
         <Divider />
         <Highlights />
         <Divider />
         <FAQ />
      </GenericPage>
   );
}
