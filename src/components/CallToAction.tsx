import { Link } from "react-router-dom";
import { useState } from "react";
import "./styles/CallToAction.css";
import HireMeModal from "./HireMeModal";

const CallToAction = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="cta-section">
        <div className="cta-buttons">
          <Link
            to="/play"
            className="cta-btn cta-btn-play"
            data-cursor="disable"
          >
            Play With Me →
          </Link>

          <button
            className="cta-btn cta-btn-hire"
            onClick={() => setOpen(true)}
          >
            Hire Me →
          </button>
        </div>
      </div>

      <HireMeModal
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
};

export default CallToAction;