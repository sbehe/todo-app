import React, { useState } from 'react';
import { useEffect } from 'react';
function Todo(){

    const [todo_list, setTodoList] = useState(() => {
        const savedTodos = localStorage.getItem("todoList");
        return savedTodos ? JSON.parse(savedTodos) : [];
      });

    useEffect (() => {
        localStorage.setItem('todoList', JSON.stringify(todo_list));
    }, [todo_list]);

    const function_addtodo = () => {
        // console.log("Add Todo function called");
        const inputField = document.getElementById('todoInput');
        const todoText = inputField.value.trim();
        if (todoText === '') {
            return;
        }
        setTodoList([...todo_list, {id: Date.now(), value: todoText, isDone: false}]);
        inputField.value = ''; // Clear the input field after adding
    };

    function function_todo_remove  (index) {
        // console.log("Remove Todo function ");
        setTodoList(todo_list.filter((_, i) => (i !== index)));
    }

    function function_move_up(index) {
        // console.log("Move Up function called");
        if (index == 0) return; // Cannot move up the first item
        const newTodoList = [...todo_list];
        [newTodoList[index - 1], newTodoList[index]] = [newTodoList[index], newTodoList[index - 1]];
        setTodoList(newTodoList);

    }
    function function_move_down(index) { 
        // console.log("Move Down function called");
        if (index == todo_list.length - 1) return; // Cannot move down the last item
        const newTodoList = [...todo_list];
        [newTodoList[index + 1], newTodoList[index]] = [newTodoList[index], newTodoList[index + 1]];
        setTodoList(newTodoList);
    }

    function change_check(index) {
        // console.log("Change Check function called");
        const newTodoList = [...todo_list];
        newTodoList[index].isDone = !newTodoList[index].isDone; // Toggle the checked state
        setTodoList(newTodoList);
    }
    return (
        <div>
            <h1>Todo List</h1>
            <div className='todo_header'>
                <input id="todoInput" type="text" placeholder="Enter a task" onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        function_addtodo();
                    }}}
                />
                <button className="todo_button" onClick={function_addtodo}>Add Todo</button>
            </div>
            <br/>
            {todo_list.map((todo_ele, index) => (
                <div key={todo_ele.id} className='todo_container'>
                    <p className='todo_item'>
                        <input type="checkbox" checked={todo_ele.isDone} onChange={() => change_check(index)}/>
                        {todo_ele.value}                       
                    </p>
                    <div className='todo_button_group'>
                        <button className='list_button' onClick={() => function_move_up(index)}>⬆️</button>
                        <button className='list_button' onClick={() => function_move_down(index)}>⬇️</button>
                        <button className='list_button' onClick={() => function_todo_remove(index)}>delete</button>
                    </div>
                </div>
            ))
            }
        </div>
    )
}
export default Todo;