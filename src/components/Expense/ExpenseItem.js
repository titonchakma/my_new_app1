
import React,{ useState } from "react";
import Expensedate from "./Expensedate";

function ExpenseItem(prop) {

  const [title,setTitle]= useState(prop.title_A);
  const justclick =()=>{
    setTitle('justclicked');
    console.log("clicked");
  }

  
  return (
    <div className="box">
      <div className="product_info">
        <h2 className="title">{title}</h2>
      </div>
      <Expensedate date={prop.date_A}></Expensedate>
      <p className="price">${prop.amount}.00</p>
      <button onClick={justclick} className="button">change title</button>
    </div>
  );
}

export default ExpenseItem;
