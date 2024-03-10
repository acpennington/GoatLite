import { React, useState } from "react";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";

export default function Vid(props) {
   const { id, title } = props;
   const thumbImg = 'url("https://img.youtube.com/vi/' + id + '/maxresdefault.jpg")';
   console.log(thumbImg);
   const [hover, setHover] = useState(false);

   return (
      <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
         <Typography fontWeight="medium" gutterBottom>
            <Link href={"https://www.youtube.com/watch?v=" + id} color="primary" target="_blank">
               {title}
            </Link>
         </Typography>
         <a href={"https://www.youtube.com/watch?v=" + id} target="_blank">
            <div
               style={{
                  position: "relative",
                  width: "100%",
                  height: 0,
                  paddingBottom: "56.25%",
                  backgroundImage: thumbImg,
                  backgroundPosition: "center",
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat"
               }}
            >
               <img
                  src="playvid.png"
                  width="25%"
                  alt={title}
                  style={{ opacity: hover ? 0.95 : 0.7, position: "absolute", margin: "auto", display: "block", top: 0, bottom: 0, left: 0, right: 0 }}
               />
            </div>
         </a>
      </div>
   );
}
