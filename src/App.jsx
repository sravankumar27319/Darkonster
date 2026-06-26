import ThemeProvider from "./contexts/ThemeContext"; 
import Navbar from './components/navbar';
import Hero from './components/hero';
import Programs from "./components/programs";
import About from "./components/about";
import Campus from "./components/campus";
import Testimonials from "./components/temp";
import Contacts from "./components/contacts";
import Footer from "./components/footer";

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-50 transition-colors duration-200">
       <Navbar />
       <Hero />
       <Programs/>
       <About/>
       <Campus/>
       <Testimonials/>
       <Contacts/>
       <Footer/>
      </div>
    </ThemeProvider>
  );
}

export default App;