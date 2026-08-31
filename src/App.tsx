import  Header from "./components/layouts/Header";
import Session1 from "./components/sections/session1";
import Session2 from "./components/sections/session2";
import Session3 from "./components/sections/session3";
import Session4 from "./components/sections/session4";
import Session5 from "./components/sections/session5";
import Session6 from "./components/sections/session6";
import Session7 from "./components/sections/session7";
import Session8 from "./components/sections/session8";
import Session9 from "./components/sections/session9";
import Session10 from "./components/sections/session10";
import Session11 from "./components/sections/session11";
import Session12 from "./components/sections/session12";
import Session13 from "./components/sections/session13";
import Footer from "./components/layouts/Footer";


const App = () => {
  return (
    <div className="bg-black min-h-screen w-[95%] max-w-[1920px] mx-auto overflow-x-hidden">
      <Header/>
      <Session1 />
      <Session2 />
      <Session3 />
      <Session4 />
      <Session5 />
      <Session6 />
      <Session7 />
      <Session8 />
      <Session9 />
      <Session10 />
      <Session11 />
      <Session12 />
      <Session13 />
      <Footer />
    </div>
  )
}

export default App