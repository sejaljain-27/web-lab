import React from "react";
import "./Cards.css";

const cricketCards = [
  {
    title: "Cricket World Cup",
    img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgKztEm_Kxjai6i7Xff3zrbEcWlzOIlSfsCrdXD8yEiu7eu-FyoXFRVbSJI2DS_Ns_vFL7u1rOyuUWUMzgCjHBLotQZ6Uqu9Hvks_yhvsZvhC98PiiOQXORrjaZn5SYAywhiTSKXOngUcw6SLqjzIGGANYgmEb5DotGl8b_JMAJMpCs2QSWyTa6bsxn/s1600/ICC-Mens-Cricket-World-Cup.jpg",
    info: "The ICC Cricket World Cup is the premier international championship of men's One Day International (ODI) cricket."
  },
  {
    title: "Famous Cricketer",
    img: "https://tse4.mm.bing.net/th/id/OIP.blljDveg0cx35v85rZrnKAHaEK?pid=Api&P=0&h=180&w=300",
    info: "Sachin Tendulkar is widely regarded as one of the greatest batsmen in the history of cricket."
  },
  {
    title: "Cricket Stadium",
    img: "https://www.india.com/wp-content/uploads/2024/08/M.-Chinnaswamy-Stadium.jpg",
    info: "Cricket stadiums are iconic venues where fans gather to watch thrilling matches and support their teams."
  }
];

function Cards() {
  return (
    <div className="cards">
      {cricketCards.map((card, idx) => (
        <div className="card" key={idx}>
          <img src={card.img} alt={card.title} style={{ width: "100%", borderRadius: "8px 8px 0 0", height: "180px", objectFit: "cover" }} />
          <h3>{card.title}</h3>
          <p>{card.info}</p>
        </div>
      ))}
    </div>
  );
}

export default Cards;