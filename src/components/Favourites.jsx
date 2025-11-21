import React from "react";
import cardData from "../cardData";

const Favourites = ({ favImgs, removeFavImg }) => {
   const userFavImages = cardData.map((data) => {
      if (favImgs.includes(data.id)) {
         return (
            <div className="fav-img-div">
               <button
                  className="closeBtn"
                  onClick={() => {
                     removeFavImg(data.id);
                  }}
               >
                  X
               </button>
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
