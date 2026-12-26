import {Todolist1} from "./Todolist1";
import {useState} from "react";
import {v1} from "uuid";

export type FilterValue = "all" | "active" | "completed"

export type Task = {
    id: string,
    title: string,
    isDone: boolean,
}

export const App1 = () => {


    // const todolistId1=v1();
    // const todolistId2=v1();

    // let[todolists, setTodolists] = useState([
    // {id:todolistId1,title:"What to learn",filter:"all"}
    // {id:todolistId2,title:"What to buy",filter:"active"}
    // ]);

    // const [tasks, setTasks] = useState({
    //     [todolistId1]: [{id: v1(), title: 'HTML&CSS', isDone: true},
    //         {id: v1(), title: 'JS', isDone: true},
    //         {id: v1(), title: 'ReactJS', isDone: false},
    //         {id: v1(), title: 'Redux', isDone: false}],
    //     [todolistId2]: [{id: v1(), title: 'ReactJS', isDone: false},
    //         {id: v1(), title: 'Redux', isDone: false}]
    // })


    const [tasks, setTasks] = useState<Task[]>([
        {id: v1(), title: 'HTML&CSS', isDone: true},
        {id: v1(), title: 'JS', isDone: true},
        {id: v1(), title: 'ReactJS', isDone: false},
        {id: v1(), title: 'Redux', isDone: false},
    ])

    const deleteTask = (Id: string) => {
        const filteredTasks = tasks.filter(t => {
            return (t.id != Id)
        })
        setTasks(filteredTasks);
    }
    // const deleteTask = (todolistId: string, taskId: string) => {
    //     setTasks({ ...tasks, [todolistId]: tasks[todolistId].filter(task => task.id !== taskId) })
    // }

    const changeFilter = (filter: FilterValue) => {
        setFilter(filter)

    }
    // const changeFilter = (todolistId: string, filter: FilterValues) => {
    //     setTodolists(todolists.map(todolist => todolist.id === todolistId ? { ...todolist, filter } : todolist))
    // }


    const [filter, setFilter] = useState<FilterValue>("all");
    let filteredTasks = tasks
    if (filter === "active") {
        filteredTasks = tasks.filter(t => !t.isDone)
    }
    if (filter === "completed") {
        filteredTasks = tasks.filter(t => t.isDone)
    }

    const createTasks = (title: string) => {
        const newTask = {id: v1(), title, isDone: false}
        const newTasks = [newTask, ...tasks]
        setTasks(newTasks)
    }
    // const createTask = (todolistId: string, title: string) => {
    //     const newTask = {id: v1(), title, isDone: false}
    //     setTasks({ ...tasks, [todolistId]: [newTask, ...tasks[todolistId]] })
    // }

    const changeTaskStatus = (taskid: string, isDone: boolean) => {
        setTasks(tasks.map(t => t.id == taskid ? {...t, isDone: isDone} : t))
// const task=tasks.find(t=>t.id===taskid)
//         if(task){
//             task.isDone=isDone
//             setTasks([...tasks])
//         }
    }
    // const onDeleteTl = (todolistId: string) => {
    //     setTodolists(todolists.filter(todolist => todolist.id !== todolistId))
    //     delete tasks[todolistId]
    //     setTasks({ ...tasks })
    // }
    const onDeleteTl = () => {
        setTasks([])
    }

    return (
        // <div >
        //     {todolists.map(t=>{

    //

        //  let filteredTasks = tasks[t.id]
        // if (filter === "active") {
        //     filteredTasks = tasks.filter(t => !t.isDone)
        // }
        // if (filter === "completed") {
        //     filteredTasks = tasks.filter(t => t.isDone)
        // }
    //         return(
    //             <Todolist1 title={t.title}
    //                        tasks={filteredTasks}
    //                        deleteTask={deleteTask}
    //                        changeFilter={changeFilter}
    //                        createTasks={createTasks}
    //                        changeTaskStatus={changeTaskStatus}
    //                        onDeleteTl={onDeleteTl}
    //             />
    //         )
    //     })}
    // </div>
    <div className="app">
        <Todolist1 title={"Tasks"}
                   tasks={filteredTasks}
                   deleteTask={deleteTask}
                   changeFilter={changeFilter}
                   createTasks={createTasks}
                   changeTaskStatus={changeTaskStatus}
                   onDeleteTl={onDeleteTl}
        />
    </div>
)
}

