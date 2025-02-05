import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import About from "../../Components/About/About";
import Work from "../../Components/Work/Work";
import Lab from "../../Components/Lab/Lab";
import TechStack from "../../Components/TechStack/TechStack";

function App() {
  return (
    <>
      <Header />
      <main>
        <About />
        <Work />
        <TechStack />
        <Lab />
      </main>
      <Footer />
    </>
  );
}

export default App;
