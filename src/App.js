import React, { useState } from "react";
import "./App.css";
import Expense from "./components/Expense/Expense";
import NewExpense from "./components/NewExpense/NewExpense";

const dummy = [
  {
    id: 1,
    title: "Nobel Chakma",
    date: new Date(2022, 10, 12),
    amount: "290",
  },
  {
    id: 2,
    title: "Juwel Marma",
    date: new Date(2023, 9, 20),
    amount: "210",
  },
  {
    id: 3,
    title: "Rahee Chakma",
    date: new Date(2024, 6, 29),
    amount: "120",
  },
];

function App() {
  const [names, setExpenseit] = useState(dummy);
  const onSaveNewExHandler = (expense) => {
    setExpenseit((exps) => {
      return [...exps,expense];
    });
  };
  return (
    <div>
      <NewExpense onSaveNewEx={onSaveNewExHandler}></NewExpense>
      <p className="success">This might be my first react success</p>
      <Expense items={names}></Expense>
    </div>
  );
}

export default App;
