import React, { useState } from "react";
import Expensefilter from "./Expensefilter";
import Expenselist from "./Expenselist";

function Expense(props) {
  const [filteredYear, setfilteredYear] = useState("2022");

  const filterChangeHandler = (selectedYear) => {
    setfilteredYear(selectedYear);
  };
  const filteredExpense = props.items.filter((expense) => {
    return expense.date.getFullYear().toString() === filteredYear;
  });

  return (
    <div>
      <Expensefilter
        selected={filteredYear}
        onChangeFilter={filterChangeHandler}
      ></Expensefilter>
      <Expenselist items={filteredExpense}></Expenselist>
    </div>
  );
}

export default Expense;
