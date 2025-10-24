//"StAuth10244: I Yonatan Ibragimov, 000920169 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else."


import React, {useState} from "react";
import Deck from "./Deck";
import Card from "./Card";

 //Simple suits and values for the cards 'wont be here for long'
    const suits = ["♤", "♡", "♢", "♧"];
    const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

    const createDeck = () => {

        const cards = [
            // Spades (A, 2-10, J, Q, K) - 13 cards
            "🂡", "🂢", "🂣", "🂤", "🂥", "🂦", "🂧", "🂨", "🂩", "🂪", "🂫", "🂭", "🂮",
            // Hearts (A, 2-10, J, Q, K) - 13 cards
            "🂱", "🂲", "🂳", "🂴", "🂵", "🂶", "🂷", "🂸", "🂹", "🂺", "🂻", "🂽", "🂾",
            // Diamonds (A, 2-10, J, Q, K) - 13 cards
            "🃁", "🃂", "🃃", "🃄", "🃅", "🃆", "🃇", "🃈", "🃉", "🃊", "🃋", "🃝", "🃎",
            // Clubs (A, 2-10, J, Q, K) - 13 cards
            "🃑", "🃒", "🃓", "🃔", "🃕", "🃖", "🃗", "🃘", "🃙", "🃚", "🃛", "🃝", "🃞",
        ];

    
        return cards.map((symbol, index) => {
            const suitIndex = Math.floor(index / 13);
            const valueIndex = index % 13;
            const suitSymbols = ["♤", "♡", "♢", "♧"];
            const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
            
            return {
                suit: suitSymbols[suitIndex],
                value: values[valueIndex] || "A", // fallback for extra cards
                symbol: symbol
            };
        });
    };

export default function App(){
    const [deck, setDeck] = useState(createDeck()); //initial deck of cards
    const [selected, setSelected] = useState([]); //selected cards
    const [pickedIndex, setPickedIndex] = useState(null); //index of picked card
    const [isShuffling, setIsShuffling] = useState(false); //shuffling state

    const drawCard = () => {
        if (deck.length === 0) return; //check if there are no cards left
        const randomIndex = Math.floor(Math.random()*deck.length); //generate a random index from the deck
        const [card] = deck.splice(randomIndex, 1); //remove the card from the deck
        setDeck([...deck]) //update the deck
        setSelected([...selected, card]); //add the card to the selected cards
    }; //draw a card from the deck

    const deal = (count) => {
        const newDeck = createDeck(); //create a new deck
        const dealt = []; //array to hold dealt cards
        for (let i = 0; i < count; i++){
            const randomIndex = Math.floor(Math.random()*newDeck.length); //get a random card index
            dealt.push(newDeck.splice(randomIndex, 1)[0]); //remove the card from the newDeck and add it to the dealt cards.
        }
        setDeck(newDeck); //update the deck state
        setSelected(dealt); //set the selected cards to the dealt cards 
        setPickedIndex(null); //reset picked index
    }; //deal a number of cards

    const reset = () => {
        setDeck(createDeck()); //reset the deck
        setSelected([]); //clear selected cards
        setPickedIndex(null) //reset the picked index
    }; //reset the game and all states

    const pickCard = (index) => {
        if (pickedIndex === null){
            setPickedIndex(index); //pick the card
        } else if (pickedIndex === index) {
            setPickedIndex(null);
        } else {
            const swapped = [...selected]; //swap the picked cards by copying the existing set of cards and making a new array in memory so that changes do not affect the main array of all the cards.
            [swapped[pickedIndex], swapped[index]] = [swapped[index], swapped[pickedIndex]]; //swap the cards
            setSelected(swapped); //update selected cards
            setPickedIndex(null); //reset the picked index
        }
    }; //pick or swap card

    const toss = () => {
        if (pickedIndex === null) return; //no card picked
        const updated = selected.filter((_, index) => index !== pickedIndex); //remove the picked card
        setSelected(updated); //update selected cards
        setPickedIndex(null); //reset picked index
    }; //toss the picked card

    const regroup = () => {
        setIsShuffling(true); //start shuffling
        setTimeout(() => {
            const shuffled = [...selected].sort(() => Math.random() - 0.5); //shuffle the selected cards
            setSelected(shuffled); //update the selected cards
            setIsShuffling(false); //end shuffling
        }, 350); //simulate shuffling delay
    };

    const wildCard = () => {
        const suit = suits[Math.floor(Math.random() * suits.length)]; //random suit
        const value = values[Math.floor(Math.random() * values.length)]; //random suit and value
        // Create a mapping from suit/value to symbol for wildcard cards
        const getSymbolForCard = (suit, value) => {
            const suitOffset = suits.indexOf(suit) * 13;
            const valueOffset = values.indexOf(value);
            // Using the same card symbols array as in createDeck
            const cards = [
                // Spades (A, 2-10, J, Q, K) - 13 cards
                "🂡", "🂢", "🂣", "🂤", "🂥", "🂦", "🂧", "🂨", "🂩", "🂪", "🂫", "🂭", "🂮",
                // Hearts (A, 2-10, J, Q, K) - 13 cards
                "🂱", "🂲", "🂳", "🂴", "🂵", "🂶", "🂷", "🂸", "🂹", "🂺", "🂻", "🂽", "🂾",
                // Diamonds (A, 2-10, J, Q, K) - 13 cards
                "🃁", "🃂", "🃃", "🃄", "🃅", "🃆", "🃇", "🃈", "🃉", "🃊", "🃋", "🃝", "🃎",
                // Clubs (A, 2-10, J, Q, K) - 13 cards
                "🃑", "🃒", "🃓", "🃔", "🃕", "🃖", "🃗", "🃘", "🃙", "🃚", "🃛", "🃝", "🃞",
            ];
            return cards[suitOffset + valueOffset];
        };
        
        const symbol = getSymbolForCard(suit, value);
        setSelected([...selected, { suit, value, symbol}]); //add a wild card to selected cards
    }; //make a wild card

    return (
        <div className="app">
            <h1>Welcome to Yoni's Deck Manipulator</h1>

            <Deck remaining = {deck.length} onClick = {drawCard} />

            <div className="controls">
                <button onClick={() => deal(5)}>Deal 5</button>
                <button onClick={() => deal(7)}>Deal 7</button>
                <button onClick={reset}>Reset</button>
                <button onClick={toss}>Toss</button>
                <button onClick={wildCard}>Wildcard</button>
                <button onClick={regroup}>Regroup</button>
            </div>

            <div className = {`cards ${isShuffling ? "shuffling" : ""}`}>
                {selected.map((card, index) => (
                    <Card
                        key = {index}
                        value = {card.value}
                        suit = {card.suit}
                        symbol={card.symbol} 
                        picked = {index === pickedIndex}
                        onClick = {() => pickCard(index)}
                        style={{ "--i": index }}
                    />
                ))}
            </div>
        </div>
    );
}