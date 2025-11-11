import React from "react";
import ExpenseItem from "./ExpenseItem";

const Expenselist = (props) => {
  if (props.items.length === 0) {
    return <h2> Found no expenses</h2>;
  }
  return (
    <ul>
      {props.items.map((expense) => (
        <ExpenseItem
          key={expense.id}
          title_A={expense.title}
          date_A={expense.date}
          amount={expense.amount}
        />
      ))}
    </ul>
  );
};

export default Expenselist;
