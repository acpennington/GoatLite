import { React, useEffect, useState } from "react";
import Link from "@mui/material/Link";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import axios from "axios";
import Vid from "./Vid";

export default function Highlights() {
   const [vids, setVids] = useState([
      { id: false, title: "Loading..." },
      { id: false, title: "Loading..." },
      { id: false, title: "Loading..." },
      { id: false, title: "Loading..." },
      { id: false, title: "Loading..." },
      { id: false, title: "Loading..." }
   ]);

   useEffect(() => {
      axios.get("/youtubevids.json").then((response) => {
         setVids(response.data);
      });
   }, []);

   return (
      <Box
         id="highlights"
         sx={{
            pt: { xs: 4, sm: 12 },
            pb: { xs: 8, sm: 16 },
            color: "white",
            bgcolor: "#06090a"
         }}
      >
         <Container
            sx={{
               position: "relative",
               display: "flex",
               flexDirection: "column",
               alignItems: "center",
               gap: { xs: 3, sm: 6 }
            }}
         >
            <Box
               sx={{
                  width: { sm: "100%", md: "60%" },
                  textAlign: { sm: "left", md: "center" }
               }}
            >
               <Typography component="h2" variant="h4">
                  Recent Videos
               </Typography>
               <Typography variant="body1" sx={{ color: "grey.400" }}>
                  We regularly publish in-depth Goat Format strategy videos on our YouTube channel. Check out our most recent videos below!
               </Typography>
            </Box>
            <Grid container spacing={2.5}>
               {vids.map((item, index) => (
                  <Grid item xs={12} sm={6} md={4} key={index}>
                     <Stack
                        direction="column"
                        color="inherit"
                        component={Card}
                        spacing={1}
                        useFlexGap
                        sx={{
                           p: 3,
                           height: "100%",
                           border: "1px solid",
                           borderColor: "grey.800",
                           background: "transparent",
                           backgroundColor: "grey.900"
                        }}
                     >
                        <Vid id={item.id} title={item.title} />
                     </Stack>
                  </Grid>
               ))}
            </Grid>
         </Container>
      </Box>
   );
}
