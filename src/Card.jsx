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
        <div className = "value">{value}</div>
        <div className = "value">{suit}</div>
    </div>
    );
}