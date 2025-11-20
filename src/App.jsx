import React from "react";
import Card from "./components/Card";
import cardData from "./cardData";

const App = () => {
   return (
      <>
         <div className="add-to-fav">
            <h2>Add to Favorite</h2>
            <div className="cards">
               {cardData.map((cardItem) => (
                  <Card key={cardItem.id} cardItem={cardItem} />
               ))}
            </div>
         </div>
      </>
   );
};

export default App;
