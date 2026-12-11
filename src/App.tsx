import React, {useEffect} from "react";
import {
  Main,
  Timeline,
  
  Expertise,
  Project,
  Contact,
  Navigation,
  Footer,
} from "./components";
import FadeIn from './components/FadeIn';
import './index.scss';

import TechnicalSummary from "./components/TechnicalSummary";
import Highlights from "./components/Highlights";


function App() {
    useEffect(() => {
        window.scrollTo({top: 0, left: 0, behavior: 'smooth'});
      }, []);

    return (
    <div className="main-container dark-mode">
        <Navigation/>
        <FadeIn transitionDuration={700}>
            <Main/>
            <TechnicalSummary/>
            
            <Timeline/>
            <Expertise/>
            <Highlights/>
            
            <Contact/>
        </FadeIn>
        <Footer />
    </div>
    );
}

export default App;