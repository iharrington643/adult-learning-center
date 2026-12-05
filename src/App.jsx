import Carousel from "./components/Carousel";
import Header from "./components/Header";

import { slides } from "./constants/index.js";

const App = () => {
  return (
    <>
      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
        <Header />
        <Carousel data={slides} />
      </div>
    </>
  )
}

export default App;
