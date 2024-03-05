import { ThemeProvider } from "@mui/system";
import { Button, Container } from "@mui/material";
import theme from "./Styles/Theme";
import AppBar from "./Components/AppBar";

function App() {
   return (
      <ThemeProvider theme={theme}>
         <Container maxWidth="xl" sx={{ background: "#fff" }}>
            <AppBar />
            <Button variant="contained">Test</Button>
         </Container>
      </ThemeProvider>
   );
}

export default App;
