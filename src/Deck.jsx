//"StAuth10244: I Yonatan Ibragimov, 000920169 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else."

import React from "react";

export default function Deck({remaining, onClick}){
    return (
        <div className = "deck" onClick = {remaining > 0 ? onClick : null}>
            {remaining > 0 ? (<div className = "deck-back">Deck ({remaining} left)</div>):(<div className = "no-cards">No cards remaining</div>)}
        </div>
    );
}