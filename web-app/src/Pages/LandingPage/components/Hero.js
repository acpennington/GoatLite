import * as React from "react";
import { alpha } from "@mui/material";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Cards from "./Cards/Cards.js";
import Link from "@mui/material/Link";

const scrollToSection = (sectionId) => {
   const sectionElement = document.getElementById(sectionId);
   const offset = 128;
   if (sectionElement) {
      const targetScroll = sectionElement.offsetTop - offset;
      sectionElement.scrollIntoView({ behavior: "smooth" });
      window.scrollTo({
         top: targetScroll,
         behavior: "smooth"
      });
      //setOpen(false);
   }
};

export default function Hero() {
   return (
      <Box
         id="hero"
         sx={(theme) => ({
            width: "100%",
            backgroundImage: theme.palette.mode === "light" ? "linear-gradient(180deg, #CEE5FD, #FFF)" : `linear-gradient(#02294F, ${alpha("#090E10", 0.0)})`,
            backgroundSize: "100% 20%",
            backgroundRepeat: "no-repeat"
         })}
      >
         <Container
            sx={{
               display: "flex",
               flexDirection: { xs: "column", md: "row" },
               alignItems: "center",
               pt: { xs: 10, sm: 15 },
               pb: { xs: 4, md: 14 }
            }}
         >
            <Box
               id="image"
               sx={{
                  mt: { xs: 8, sm: 10 },
                  alignSelf: "center",
                  aspectRatio: 10 / 5,
                  display: "grid",
                  placeItems: "center",
                  width: { xs: "100%", md: "50%" },
                  zIndex: 0
               }}
            >
               <Cards />
            </Box>
            <Stack spacing={2} useFlexGap sx={{ width: { xs: "100%", md: "50%" }, pl: { xs: 0, sm: 4, md: 8 }, zIndex: 1 }}>
               <Typography
                  component="h1"
                  variant="h1"
                  sx={{
                     display: "flex",
                     flexDirection: { xs: "column", md: "row" },
                     alignSelf: "center",
                     textAlign: "center",
                     textShadow: (theme) => (theme.palette.mode === "light" ? "3px 3px 3px white" : "3px 3px 3px black")
                  }}
               >
                  Play and Learn
               </Typography>
               <Typography
                  component="span"
                  variant="h1"
                  sx={{
                     color: (theme) => (theme.palette.mode === "light" ? "primary.main" : "primary.light"),
                     alignSelf: "center",
                     textAlign: "center"
                  }}
               >
                  Goat Format
               </Typography>
               <Typography variant="subtitle2" textAlign="center" color="text.secondary">
                  Your ultimate resource to mastering Goat Format, Yu-Gi-Oh's most cherished retro format from 2005. Rules, strategy, card database,
                  tournaments, winning decklists, and matchup data.
                  <br />
                  <br />
                  <Link onClick={() => scrollToSection("features")}>Keep scrolling to learn more.</Link>
               </Typography>
            </Stack>
         </Container>
      </Box>
   );
}
