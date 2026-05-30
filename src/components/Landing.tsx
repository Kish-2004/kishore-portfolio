import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { config } from "../config";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              KISHORE
              <br />
              <span>KUMAR R</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>A</h3>

            <h2 className="landing-h2-1">Software Engineer</h2>

            <h2 className="landing-h2-info">Java Full-Stack & AI Developer</h2>
          </div>
          {/* Mobile photo - replace mypicnbg.png with your own photo (no background) */}
          <div className="mobile-photo">
            <img src="/images/kishoreimage.png" alt={config.developer.fullName} />
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
