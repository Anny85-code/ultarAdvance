import "./UltraAdvanceLoader.css";
import logo from "../../assets/a12.png";

const UltraAdvanceLoader = ({ size = "medium", message = "Loading..." }) => {
  return (
    <div className={`ua-loader ua-${size}`}>
      <div className="ua-loader-ring">
        <img src={logo} alt="UltraAdvance" />
      </div>
      <p>{message}</p>
    </div>
  );
};

export default UltraAdvanceLoader;
