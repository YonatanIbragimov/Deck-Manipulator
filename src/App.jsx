import React, {useState} from "react";
import Deck from "./Deck";
import Card from "./Card";

 //Simple suits and values for the cards 'wont be here for long'
    const suits = ["♥", "♦", "♣", "♠"];
    const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

    function createDeck() {
        return suits.flatMap(suit => values.map(value => ({suit, value}))); //create a new deck of cards by first mapping each suit in the suits array to each value in the values array. This creates 4 arrays, one for each suit, containing all 13 values per array. Then the flat portion of the flatMap() function takes the 4 separate arrays and puts them together into one array containing all 52 cards.
    }

export default function App(){
    const [deck, setDeck] = useState(createDeck()); //initial deck of cards
    const [selected, setSelected] = useState([]); //selected cards
    const [pickedIndex, setPickedIndex] = useState(null); //index of picked card
    const [isShuffling, setIsShuffling] = useState(false); //shuffling state

    return (
        <div className="app">
            <h1>Welcome to Yoni's Deck Manipulator</h1>
        </div>
    );
}