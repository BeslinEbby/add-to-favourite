import { useState } from "react";
import heart from "../assets/heart-solid.svg"

const Card = ({cardItem}) => {
   const [btnTextState, setBtnTextState] = useState("add to favourites");
   const [classState, setClassState] = useState("");

   return (
      <div className={`card `}>
         <img src={heart} className="heart" />
         <img src={cardItem.imgSrc} className="card-img" />
         <button>{btnTextState}</button>
      </div>
   );
};

export default Card;
