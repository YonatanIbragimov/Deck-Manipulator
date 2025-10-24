import React from "react";

export default function Card({value, suit, picked, onClick, style}){
    const isRed = suit === "♡" || suit === "♢";

    return (
    <div
        className = {`card ${picked ? "picked" : ""} ${isRed ? "red" : "black"}`}
        onClick = {onClick}
        style = {style}
    >
        <div className = "value">{value}</div>
        <div className = "value">{suit}</div>
    </div>
    );
}