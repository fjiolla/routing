import { useState,useEffect } from 'react'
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
    let [task, setTask] = useState(() => {
        const saved = localStorage.getItem("task");
        return saved ? JSON.parse(saved) : [];
    });
    let [completed,setCompleted] = useState(false);

    useEffect(() => {
        localStorage.setItem("task",JSON.stringify(task))
    }, [task])

    const handleClick = (e) => {
        e.preventDefault();
        //console.log(title);
        //console.log(description);
        let createArray = {
            title,
            description,
            completed
        }

        if(createArray.title === "" || createArray.description === "") {
            alert("Add title and description both")
        }

        if(task.length < 4) {
        setTask(prevTask => [...prevTask, createArray]);
        }

        setTitle("");
        setDescription("");
        setCompleted(false);

        if(task.length >= 3) {
            alert("Cannot add more items");
        }
    }

    /*
    const handleControl = (index) => {
        setTask(task.map((task,index) => task === index ? {...task, completed: !task.completed} : task))
        let value = completed;
        task.map((value,idx) => idx===index ? value.completed )
    }*/

    const handleControl = (value,index) => {
        /*
        value.map((control,idx) => {
            if(index === idx) setCompleted(!value.completed)
        })
       for(const [value,idx] of Object.entries(value)) {
        if(index === idx) setCompleted(!value.completed)
       }
        */
       setTask(task => task.map((value, idx) => idx === index ? {...value, completed: !value.completed} : value));
        //setCompleted(value.completed);
    }

    return (
        <div className="contents">
            <div className="content">
            <form className="tasks">
                <label id="title">Title</label>
                <input id="title" value={title} placeholder="Enter Title" onChange={(e) => setTitle(e.target.value)}></input>
                <label id="title">Description</label>
                <input type="text" id="title" placeholder="Enter description" value={description} onChange={(e) => setDescription(e.target.value)}></input>
                <input id="title" type="checkbox" checked={completed} onChange={(e) => setCompleted(e.target.checked)}></input>
                <button id="title" type="submit" onClick={handleClick}>Add Task</button>
            </form>
            </div>
{/*
            <div className="showTasks">
        {
            task.map((value,index) => (
                <ul key={index} className="show">
                    <label className="a">Title</label>
                    <li className="ab">{value.title}</li>
                    <label className="a">Description</label>
                    <li className="ab">{value.description}</li>
                    <input type="checkbox" checked={value.completed} onClick={() => handleControl(value,index)}></input>
                    <li className="ab">{value.completed ? "Completed" : "Pending"}</li>
                </ul>
            ))
        }
            */}

        <div className="showTasks">
            <ul>
                {
                    task.map((value,index) => (
                        (value.title !== "" && value.description !== "") &&
                        <li key={index} className="show">
                            <label className="a">Title</label>
                            <span className="ab">{value.title}</span>
                            <label className="a">Description</label>
                            <span className="ab">{value.description}</span>
                            <input type="checkbox" checked={value.completed} onClick={() => handleControl(value,index)}></input>
                            <span className="ab">{value.completed ? "Completed" : "Pending"}</span>
                        </li>
                    ))
                }
            </ul>
        </div>
        </div>
    )
}

export default Category;