//  import React from 'react';
// import styles from './Utility.module.css';

// const Utility = () => {
//   return (
//  <div className={styles.mainBanner}>
//         <div className={styles.innerBanner}>
//           <p>KEEP UP WITH US</p>
//         </div>
//       </div>
//   );
// }

// export default Utility;

import React from "react";
// import styles from "./BannerHead.module.css";

// const BannerHead = ({
//   mainClass = "",
//   innerClass = "",
//   text = "KEEP UP WITH US",
// }) => {
//   return (
//     <div className={`${mainClass}`}>
//       <div className={`${innerClass}`}>
//         <p>{text}</p>
//       </div>
//     </div>
//   );
// };

// export default BannerHead;

// import React from "react";
// import styles from "./Utility.module.css";

const BannerHead = ({
  mainClass = "",
  innerClass = "",
  text = "",

  // OPTION 1 → pass background image directly as prop
  backgroundImage = "",

  // OPTION 2 → allow inline custom styles
  customStyle = {},
}) => {
  const dynamicStyle = backgroundImage
    ? {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        ...customStyle,
      }
    : customStyle;

  return (
    <div className={`${mainClass}`} style={dynamicStyle}>
      <div className={`${innerClass}`}>
        <p>{text}</p>
      </div>
    </div>
  );
};

export default BannerHead;