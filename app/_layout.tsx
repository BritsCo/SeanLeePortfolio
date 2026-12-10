import "../global.css";
import { Slot } from "expo-router";
import { Footer } from "../components/Footer";
import { NavBar } from "../components/NavBar";
import { ThemeProvider } from "../components/ThemeContext";
import { TransitionProvider } from "../components/Transition";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <TransitionProvider>
        <NavBar />
        <main id="main">
          <Slot />
        </main>
        <Footer />
        <div className="grain" aria-hidden />
      </TransitionProvider>
    </ThemeProvider>
  );
}
