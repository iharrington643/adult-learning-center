import Carousel from "./components/Carousel";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Programs from "./components/Programs";

import { slides } from "./constants/index.js";

const App = () => {
  return (
    <>
      <div className="overflow-hidden">
        <Header />
        <Carousel data={slides} />
        <Hero />
        <Programs />
      </div>
    </>
  )
}

export default App;
