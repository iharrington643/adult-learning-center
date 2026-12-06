import Carousel from "./components/Carousel";
import Header from "./components/Header";

import { slides } from "./constants/index.js";

const App = () => {
  return (
    <>
      <div className="overflow-hidden">
        <Header />
        <Carousel data={slides} />
      </div>
    </>
  )
}

export default App;
