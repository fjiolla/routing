import { useState } from 'react'
//import { useParams } from 'react-router-dom'
import './Header.css'

/*
function Category() {
    const {id} = useParams();

    let [counter,setCounter] = useState(0);

    const addValue = () => {
        if(counter<=21) {
        setCounter(counter+1);
        }
    }

    const removeValue = () => {
        if(counter>=1) {
        setCounter(counter-1);
        }
    }

    return (
        <div className='content'>
            <h1>This is category page : {id}</h1>
            <h1>The counter value is : {counter} </h1>
            <button onClick={addValue}>Add</button>
            <button onClick={removeValue}>Remove</button>
        </div>
    )
}
*/

function Category() {

    let [title,setTitle] = useState("");
    let [description,setDescription] = useState("");
    let [task,setTask] = useState([]);

    const handleClick = (e) => {
        e.preventDefault();
        //console.log(title);
        //console.log(description);
        let createArray = {
            title,
            description
        }
        if(task.length < 4) {
        setTask(prevTask => [...prevTask, createArray]);
        }

        setTitle("");
        setDescription("");

        if(task.length >= 3) {
            alert("Cannot add more items");
        }
    }

    return (
        <div className="contents">
            <div className="content">
            <form className="tasks">
                <label id="title">Title</label>
                <input id="title" value={title} placeholder="Enter Title" onChange={(e) => setTitle(e.target.value)}></input>
                <label id="title">Description</label>
                <input type="text" id="title" placeholder="Enter description" value={description} onChange={(e) => setDescription(e.target.value)}></input>
                <button id="title" type="submit" onClick={handleClick}>Add Task</button>
            </form>
            </div>

            <div className="showTasks">
        {
            task.map((value,index) => (
                <ul key={index} className="show">
                    <label className="a">Title</label>
                    <li className="ab">{value.title}</li>
                    <label className="a">Description</label>
                    <li className="ab">{value.description}</li>
                </ul>
            ))
        }
        </div>
        </div>
            
    )
}

export default Category;