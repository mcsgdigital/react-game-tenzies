import { useEffect, useRef, useState } from 'react';
import styles from './Tenzies.module.css';
import Die from './components/Die';
import Confetti from 'react-confetti';


function Tenzies() {
  const [dice, setDice] = useState(() => generateAllNewDice());
  const gameWon = dice.every(die => die.isHeld) && dice.every(die => die.value === dice[0].value);
  const width = window.innerWidth;
  const height = window.innerHeight;
  const ref = useRef(null);

  const diceElements = dice.map((dieObj, index) => 
    <Die 
      key={index} 
      info={dieObj} 
      changeDieHold={() => changeDieHold(dieObj.id)}
    />);

  function generateAllNewDice() {
    return new Array(10)
      .fill(0)
      .map((num, index) => ({
        id: index,
        value: Math.ceil(Math.random() * 6),
        isHeld: false
      }));
  }

  function handleRollDice() {
    if (gameWon) {
      setDice(generateAllNewDice());
      return;
    }

    const newDice = dice.map(die => 
      die.isHeld ? die : {
        ...die,
        value: Math.ceil(Math.random() * 6)
      }
    );

    setDice(newDice);
  }

  function changeDieHold(id) {
    setDice(prevDice => 
      prevDice.map(die => 
        die.id === id ? {...die, isHeld: !die.isHeld} : die
      )
    );
  }

  useEffect(() => {
    if (gameWon && ref.current) {
      ref.current.focus();
    }
  }, [gameWon]);
  

  return (
      <main>
        {
          gameWon && 
          <Confetti 
            width={width} 
            height={height}
            recycle={false}
            numberOfPieces={1000}
          />
        }
        <div aria-live="polite" className={styles["sr-only"]}>
            {gameWon && <p>Congratulations! You won!<br/>Press "New Game" to start again.</p>}
        </div>
        <div className={styles['game-description']}>
          <h1>Tenzies</h1>
          <p>Roll until all dice are the same.<br/>Click each die to freeze it<br/>at its current value between rolls.</p>
        </div>
        <div className={styles['dice-container']}>
          {
            diceElements
          }
        </div>
        <button 
          className={styles['roll-dice-button' ]}
          onClick={handleRollDice}
          ref={ref}
        >{
            gameWon ? "New Game" : "Roll"
          }</button>
      </main>
  );
}

export default Tenzies;
