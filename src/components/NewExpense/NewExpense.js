import React from "react";
import ExpenseForm from "./ExpenseForm";
import "./newexpense.css";

const NewExpense = (props) => {

  const save_expenseHandler= (enteredExpensedata) =>{
    const expenseData_A={
      ...enteredExpensedata,
      id: Math.random().toString()

    }

    props.onSaveNewEx(expenseData_A);
    console.log(expenseData_A);
  }
  
  
  return (
    <div className="newexpense">
      <ExpenseForm onSave_expense={save_expenseHandler}></ExpenseForm>
    </div>
  );
}; 

export default NewExpense;
