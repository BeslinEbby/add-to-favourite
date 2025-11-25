import React, { useState } from "react";
import Card from "./components/Card";
import cardData from "./cardData";
import Favourites from "./components/Favourites";

const App = () => {
   const [favImgs, setFavImgs] = useState([]);

   const removeFavImg=(imgId) =>{
      setFavImgs(favImgs.filter((id) => id !== imgId));
   }

   return (
      <div className="container">
         <div className="add-to-fav">
            <h2>Add to Favourite</h2>
            <div className="cards">
               {cardData.map((cardItem) => (
                  <Card key={cardItem.id} cardItem={cardItem} favImgs={favImgs} setFavImgs={setFavImgs}  />
               ))}
            </div>
         </div>
         {favImgs.length > 0 && <Favourites favImgs={favImgs} removeFavImg={removeFavImg} />}
      </div>
   );
};

export default App;
