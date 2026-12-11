"use client";

import { useState } from "react";
import { completeRatioSets, twoPartRatio, type ItemPair } from "@/lib/ratio-proportion-model";
import styles from "./number-types-explorer.module.css";

const stocks: ItemPair[] = [[9, 8], [6, 9], [1, 8]];
const [bluePerPack, goldPerPack] = twoPartRatio;
const target = 2;

function Quantities({ max }: { max: number }) {
  return Array.from({ length: max + 1 }, (_, amount) => <option key={amount} value={amount}>{amount}</option>);
}

function PredictOrder() {
  const [choice, setChoice] = useState(0);
  const [prediction, setPrediction] = useState("");
  const [checked, setChecked] = useState(false);
  const stock = stocks[choice];
  const { capacities, sets, leftovers } = completeRatioSets(stock, twoPartRatio)!;
  return <div className={styles.explorerResult}>
    <h4>Round 1 · Predict how many packs you can fill</h4>
    <form className={styles.controls} onSubmit={event => {
      event.preventDefault();
      if (prediction !== "") setChecked(true);
    }}>
      <label>Choose a stock
        <select value={choice} onChange={event => {
          setChoice(Number(event.currentTarget.value));
          setPrediction("");
          setChecked(false);
        }}>
          {stocks.map(([blue, gold], index) => <option key={index} value={index}>{blue} blue and {gold} gold</option>)}
        </select>
      </label>
      <label>Most full packs
        <select value={prediction} onChange={event => {
          setPrediction(event.currentTarget.value);
          setChecked(false);
        }}>
          <option value="">Choose a number</option>
          <Quantities max={6} />
        </select>
      </label>
      <button disabled={prediction === ""}>Pack the order</button>
    </form>
    <div role="status">{checked && <>
      <p><strong>{Number(prediction) === sets ? "Correct. " : "Check how many packs each colour can supply. "}</strong>
        You can fill {sets} {sets === 1 ? "pack" : "packs"}.</p>
      <p>The blue beads can supply {capacities[0]} packs and the gold beads can supply {capacities[1]}.
        Each pack uses both colours, so take the smaller number.</p>
      <p><strong>Left over</strong> · {leftovers[0]} blue and {leftovers[1]} gold.</p>
    </>}</div>
  </div>;
}

function DesignStocks() {
  const [stocks, setStocks] = useState<[ItemPair, ItemPair]>([[0, 0], [0, 0]]);
  const [checked, setChecked] = useState(false);
  const sameStock = stocks[0][0] === stocks[1][0] && stocks[0][1] === stocks[1][1];
  const results = stocks.map(stock => completeRatioSets(stock, twoPartRatio)!);
  const eachFits = results.every(result => result.sets === target);

  function changeStock(index: number, stock: ItemPair) {
    setStocks(current => index === 0 ? [stock, current[1]] : [current[0], stock]);
    setChecked(false);
  }

  return <div className={styles.explorerResult}>
    <h4>Round 2 · Design two stocks</h4>
    <p>Choose two different stocks. Each must fill exactly {target} packs with too few beads to fill a third.</p>
    <form className={styles.controls} onSubmit={event => { event.preventDefault(); setChecked(true); }}>
      {stocks.map(([blue, gold], index) => <fieldset className={styles.proportionTable} key={index}>
        <legend>Stock {index + 1}</legend>
        <label>Blue beads
          <select value={blue} onChange={event => changeStock(index, [Number(event.currentTarget.value), gold])}>
            <Quantities max={12} />
          </select>
        </label>
        <label>Gold beads
          <select value={gold} onChange={event => changeStock(index, [blue, Number(event.currentTarget.value)])}>
            <Quantities max={12} />
          </select>
        </label>
      </fieldset>)}
      <button>Check both stocks</button>
    </form>
    <div role="status">{checked &&
      <p><strong>{sameStock ? "Change at least one count to make the stocks different."
        : eachFits ? "Both stocks work. Each fills exactly two packs."
          : "Use the two results to adjust your stocks. Each needs to fill two packs and stop there."}</strong></p>
    }</div>
    {checked && <>
      <table>
        <caption>Packs and beads left over</caption>
        <thead><tr><th scope="col">Stock</th><th scope="col">Packs</th><th scope="col">Blue left</th><th scope="col">Gold left</th></tr></thead>
        <tbody>{results.map(({ sets, leftovers }, index) => <tr key={index}>
          <th scope="row">{index + 1}</th><td>{sets}</td><td>{leftovers[0]}</td><td>{leftovers[1]}</td>
        </tr>)}</tbody>
      </table>
      {eachFits && !sameStock && <p>Which colour prevents a third pack in each stock?</p>}
    </>}
  </div>;
}

export default function RatioOrderGame({ transferHref }: { transferHref: string }) {
  return <details className={`card ${styles.explorer}`} id="ratio-order-game">
    <summary>Optional game · Fill the order</summary>
    <p>Each party pack takes <strong>{bluePerPack} blue beads</strong> and <strong>{goldPerPack} gold beads</strong>.
      Use the same ratio for every pack. Only full packs count.</p>
    <PredictOrder />
    <DesignStocks />
    <p><a href={transferHref}>Try the radio show problem on paper</a></p>
  </details>;
}
