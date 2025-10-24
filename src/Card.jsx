//"StAuth10244: I Yonatan Ibragimov, 000920169 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else."

import React from "react";

export default function Card({value, suit, symbol, picked, onClick, style}){
    const isRed = suit === "♡" || suit === "♢";
    const displayContent = symbol ? (
        <div className="symbol">{symbol}</div>
    ) : (
        <>
            <div className="value">{value}</div>
            <div className="value">{suit}</div>
        </>
    );
    return (
    <div
        className = {`card ${picked ? "picked" : ""} ${isRed ? "red" : "black"}`}
        onClick = {onClick}
        style = {style}
    >
        {displayContent}
        
    </div>
    );
}