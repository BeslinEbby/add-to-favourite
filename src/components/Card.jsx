import { useEffect, useState } from "react";
import heart from "../assets/heart-solid.svg"

const Card = ({cardItem, favImgs, setFavImgs}) => {
   const [btnTextState, setBtnTextState] = useState("add to favourites");
   const [classState, setClassState] = useState("");

   function addToFavorites(imgId) {
      if (favImgs.includes(imgId)) {
         setFavImgs(favImgs.filter((item) => item !== imgId));
      } else {
         setFavImgs([...favImgs, imgId]);
      }
   }

   useEffect(() => {
      if (favImgs.includes(cardItem.id)) {
         setBtnTextState("remove from favorites");
         setClassState("active");
      } else {
         setBtnTextState("add to favorites");
         setClassState("");
      }
   }, [favImgs, cardItem.id]);

   return (
      <div className={`card ${classState}`}>
         <img src={heart} className="heart" />
         <img src={cardItem.imgSrc} className="card-img" />
         <button onClick={()=>addToFavorites(cardItem.id)}>{btnTextState}</button>
      </div>
   );
};

export default Card;
