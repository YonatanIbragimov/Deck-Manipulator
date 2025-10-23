import React from "react";

export default function Deck({remaining, onClick}){
    return (
        <div className = "Deck" onClick = {remaining > 0 ? onClick : null}>
            {remaining > 0 ? (<div className = "deck-back">Deck ({remaining} left)</div>):(<div className = "no-cards">No cards remaining</div>)}
        </div>
    );
}