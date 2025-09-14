let todoList = [{ item: 'buy milk', duedate: '14/09/2025' }, { item: 'go to college ', duedate: '14/09/2025' }];
dispalyitem();
function addtodo() {
  let inputElement = document.querySelector('#todo-input');
  let dateElement = document.querySelector('#todo-date');
  let todoItem = inputElement.value;
  let tododate = dateElement.value;
  todoList.push({item:todoItem,duedate:tododate});
  inputElement.value = '';
  dateElement.value='';
  dispalyitem();

}
function dispalyitem() {
  let dispalyelement = document.querySelector('.todo-items');
  let newhtml = '';
  for (let i = 0; i < todoList.length; i++) {
    let item=todoList[i].item;
    let duedate=todoList[i].duedate;
    newhtml += `
    <span>${item}</span>
        <span>${duedate}</span>
    <button id="delete" onclick="todoList.splice(${i},1); dispalyitem();">Delete</button>
    `;
  }
  dispalyelement.innerHTML = newhtml;
  // innerText+todoList[i];
  // innerText+"\n"+todoList[i];
}