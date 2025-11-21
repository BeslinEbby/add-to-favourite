import React from "react";
import cardData from "../cardData";

const Favourites = ({ favImgs }) => {
   const userFavImages = cardData.map((data) => {
      if (favImgs.includes(data.id)) {
         return (
            <div className="fav-img-div">
               <button className="closeBtn">X</button>
               <img src={data.imgSrc} className="fav-img" />
            </div>
         );
      }
   });

   return (
      <div className="favourites">
         <h2>Favourites</h2>
         <div className="fav-imgs">{userFavImages}</div>
      </div>
   );
};

export default Favourites;
