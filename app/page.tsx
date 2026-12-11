import Navbar from "../components/Navbar";
import HeroSlider from "../components/HeroSlider";
import About from "../components/About";
import Programmes from "../components/Programmes";
import News from "../components/News";
import GetInvolved from "../components/GetInvolved";
import Footer from "../components/Footer";


export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSlider />
      <About />
      <Programmes />
        <News />
        <GetInvolved />
        <Footer />
    </main>
  );
}