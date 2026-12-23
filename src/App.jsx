import Carousel from "./components/Carousel";
import Header from "./components/Header";
import Hero from "./components/Hero";

import { slides } from "./constants/index.js";

const App = () => {
  return (
    <>
      <div className="overflow-hidden">
        <Header />
        <Carousel data={slides} />
        <Hero />
      </div>
    </>
  )
}

export default App;
