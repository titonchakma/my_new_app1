import React, { useState } from "react";
import "./form.css";

const ExpenseForm = (props) => {
  const[enterTitle, setenterTitle] = useState('');
  const[enterAmount, setenterAmount]= useState('');
  const[enterDate,setenterDate]= useState('');

  const inputHandler = (event) =>{
    setenterTitle(event.target.value);
  }

  const amountHandler =(event) =>{
    setenterAmount(event.target.value);
  }

  const dateHandler=(event)=>{
    setenterDate(event.target.value);

  }

  const submitHandler=(event)=>{
    event.preventDefault();

    const expenseData={
      title: enterTitle,
      amount: enterAmount,
      date: new Date(enterDate)
    };

    props.onSave_expense(expenseData);
    console.log(expenseData);
    setenterTitle('');
    setenterAmount('');
    setenterDate('');

  }

  return (
    <form onSubmit={submitHandler}>
      <div className="expense_info">
        <div>
          <label className="label">Title</label>
          <input className="input" type="text" value={enterTitle} onChange={inputHandler}></input>
        </div>

        <div>
          <label className="label">Amount</label>
          <input className="input" type="number" value={enterAmount} min="0.01" step="0.01" onChange={amountHandler}></input>
        </div>

        <div>
          <label className="label">Date</label>
          <input className="input" type="date" min="2022-01-01" value={enterDate} max="2025-12-12" onChange={dateHandler}></input>
        </div>
      </div>

      <div className="ex-flex">
        <button className="submit" type="submit">Add Expense</button>
      </div>
    </form>
  );
};

export default ExpenseForm;
