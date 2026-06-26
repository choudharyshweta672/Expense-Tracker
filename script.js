let total=0;
let count=0;

function addExpense(){
    let input1=document.getElementById("ExpenseName");
    let input2=document.getElementById("expenseAmount");
    let expenseName=input1.value;
    let amount=input2.value;

     if(expenseName == ""){
    alert("Please Enter Expense Name");
    return;
}

if(amount == ""){
    alert("Please Enter Amount");
    return;
}
   console.log(expenseName);
   console.log(amount);
    let li = document.createElement("li");
    let today = new Date().toLocaleDateString();
    // li.innerHTML =
    // expenseName + " ₹" + amount+
    // ' <button onclick="deleteExpense(this)">❌</button>';
// li.innerHTML =
// expenseName +
// " ₹" +
// amount +
// " (" +
// today +
// ") " +
// '<button onclick="deleteExpense(this)">❌</button>';
li.innerHTML =
category +
" | " +
expenseName +
" ₹" +
amount +
" | " +
today +
' <button onclick="deleteExpense(this)">❌</button>';
    document
    .getElementById("ExpenseList")
    .appendChild(li);
total = total + Number(amount);

document.getElementById("total").innerText =
"Total: ₹" + total;
input1.value = "";
input2.value = "";
count++;
document.getElementById("expenseCount").innerText=
"Expenses: "+count;

}
function deleteExpense(button){
    let li=button.parentElement;
    let text=li.innerText;
    let amount=Number(
        text.split("₹")[1]
    );
    total=total-amount;
    document.getElementById("total").innerText=
    "Total: ₹"+total;
    li.remove();
   count--;
   document.getElementById("expenseCount").innerText=
   "Expenses: "+count;



}
document
.getElementById("expenseAmount")
.addEventListener("keypress",function(event){
    if(event.key==="Enter"){
        addExpense();
    }

});