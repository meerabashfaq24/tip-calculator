import { useState } from "react"

function App() {
  // ---------------- STATE ----------------
  const [bill, setBill] = useState("")
  const [tip, setTip] = useState("")
  const [people, setPeople] = useState("1")
  const [selectedTip, setSelectedTip] = useState<number | null>(null)

  // ---------------- PARSING ----------------
  const billNum = Number(bill)
  const tipNum = Number(tip)
  const peopleNum = Number(people)

  // ---------------- VALIDATION ----------------
  const billError =
    bill && (isNaN(billNum) || billNum <= 0)
      ? "Enter a valid bill amount (> 0)"
      : ""

  const tipError =
    tip && (isNaN(tipNum) || tipNum < 0 || tipNum > 100)
      ? "Tip must be between 0 and 100"
      : ""

  const peopleError =
    people && (isNaN(peopleNum) || peopleNum < 1)
      ? "People must be at least 1"
      : ""

  const canCalculate =
    !billError && !tipError && !peopleError && bill !== "" && people !== ""

  // ---------------- CALCULATIONS ----------------
  const tipAmount = canCalculate ? (billNum * tipNum) / 100 : 0
  const total = canCalculate ? billNum + tipAmount : 0
  const perPerson = canCalculate ? total / peopleNum : 0

  // ---------------- RESET ----------------
const reset = () => {
    setBill("")
    setTip("")
    setPeople("1")
    setSelectedTip(null)
  }

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", fontFamily: "Arial" }}>
      <h1>Tip Calculator</h1>

      {/* BILL */}
      <div>
        <label>Bill Amount (Rs)</label>
        <input
          type="text"
          value={bill}
          onChange={(e) => setBill(e.target.value)}
        />
        {billError && <p style={{ color: "red" }}>{billError}</p>}
      </div>

      <br />

      {/* TIP */}
      <div>
        <label>Tip Percentage</label>

        <div style={{ display: "flex", gap: "8px", margin: "8px 0" }}>
          {[10, 15, 20].map((value) => (
            <button
              key={value}
              onClick={() => {
                setTip(String(value))
                setSelectedTip(value)
              }}
              style={{
                background: selectedTip === value ? "black" : "#ddd",
                color: selectedTip === value ? "white" : "black",
                padding: "6px 10px",
   border: "none",
                cursor: "pointer",
              }}
            >
              {value}%
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Custom tip %"
          value={tip}
          onChange={(e) => {
            setTip(e.target.value)
            setSelectedTip(null)
          }}
        />

        {tipError && <p style={{ color: "red" }}>{tipError}</p>}
      </div>

      <br />

      {/* PEOPLE */}
      <div>
        <label>Number of People</label>
        <input
          type="text"
          value={people}
          onChange={(e) => setPeople(e.target.value)}
        />
        {peopleError && <p style={{ color: "red" }}>{peopleError}</p>}
      </div>

      <hr />

      {/* OUTPUT */}
      <div>
        <h2>Results</h2>

        <p>Tip Amount: Rs {tipAmount.toFixed(2)}</p>
        <p>Total: Rs {total.toFixed(2)}</p>
  <p>Per Person: Rs {perPerson.toFixed(2)}</p>
      </div>

      <br />

      {/* RESET */}
      <button onClick={reset} style={{ padding: "8px 12px" }}>
        Reset
      </button>
    </div>
  )
}

export default App