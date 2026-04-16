import React from "react";
import Greating from "./Components/Greating";
import Hero from "./Components/Hero";
import Counter from "./Components/Counter";



const App: React.FC = () => {
  return (
    <>
      <Greating name="Mike Tyson" year={2026} />
      <Hero isAdmin={true} />
      <Counter />
      
    </>
  );
};

export default App;
