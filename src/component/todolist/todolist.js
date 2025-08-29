import React, { Component } from 'react';
import "./todolist.css"


 class Todolist extends Component {

    state  ={
        input:"",
        items :[]
    }

   handleChange = (event)=>{
    this.setState({
        input: event.target.value
    })
    }

   storeItems = (event)=>{
    event.preventDefault();
    const {input,items} = this.state
    if (input.trim() === "") {
        return; // Exit if the input is empty or contains only spaces
    }
    const newItem = {
        text:input,
        checked:false
    }

    this.setState({
        items:[...items,newItem],
        input:""
    })

   }
deleteItem = (index)=>{
    const allItems = this.state.items;
    allItems.splice(index,1);

    this.setState({
        items:allItems
    })

}
toggleCheck=(index)=>{
    const checkedItems = [...this.state.items];
    checkedItems[index].checked = !checkedItems[index].checked;

    this.setState({
        items:checkedItems
    })

}
  render() {
    const {input,items} = this.state
    console.log(items)
    return (
      <div className='todo-container'>
       
        <form className='input-section' onSubmit={this.storeItems} >
        <h1>My Todo List</h1> 
        <input type="text" value={input} onChange={this.handleChange} placeholder='Enter task...'/>
        </form>
        <ul>
            {items.map((item,index)=>(

            
            <li key={index} className={item.checked?'completed':""}>

                <input type='checkbox' checked={item.checked} onChange={()=>this.toggleCheck(index)}/> 
            {item.text}   
            <i className="fa-solid fa-trash-can" onClick={()=>this.deleteItem(index)}></i></li>

            ))}

        </ul>
      </div>
    )
  }
}

export default Todolist;