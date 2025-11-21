import React, { useState } from "react";
import Card from "./components/Card";
import cardData from "./cardData";

const App = () => {
   const [favImgs, setFavImgs] = useState([]);
   return (
      <>
         <div className="add-to-fav">
            <h2>Add to Favorite</h2>
            <div className="cards">
               {cardData.map((cardItem) => (
                  <Card key={cardItem.id} cardItem={cardItem} favImgs={favImgs} setFavImgs={setFavImgs}  />
               ))}
            </div>
         </div>
         {favImgs.length > 0 && <Favorites favImgs={favImgs}  />}
      </>
   );
};

export default App;
