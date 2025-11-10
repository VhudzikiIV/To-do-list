import React, { useState } from 'react';
//react ndi ndi structure kana fw kana milayo uri zwithu zwi chimbile 
//useState i shumisa milayo ya react uri ikone u ita zwithu zwi shume zwavhudi

interface AddTodoProps {
  onAdd: (text: string) => void;
}

//rfc ivhudza ts uri huco shumisa luambo lufhio
const AddTodo: React.FC<AddTodoProps> = ({ onAdd }) => {
  const [text, setText] = useState('');

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      if (text.trim()) {
        onAdd(text.trim());
        setText('');
      }

    }} className="add-todo-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="todo-input"
      />
      <button type="submit" className="add-button">
        Add Task
      </button>
    </form>
  );
};

export default AddTodo;