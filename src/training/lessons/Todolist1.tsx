import {FilterValue, Task} from "./App1";
import {Button1} from "./Button1";
import {ChangeEvent, useState} from "react";
import "../../App.css";


type TodolistType = {
    title: string
    tasks: Task[]
    date?: string
    deleteTask: (Id: string) => void
    changeFilter: (filter: FilterValue) => void
    createTasks: (title: string) => void
    changeTaskStatus: (taskid: string, isDone: boolean) => void
    onDeleteTl: () => void
}


export const Todolist1 = ({
                              title,
                              tasks,
                              date,
                              deleteTask,
                              changeFilter,
                              createTasks,
                              changeTaskStatus,
                              onDeleteTl,
                          }: TodolistType) => {

    const [taskTitle, setTaskTitle] = useState("")

    const[error, setError] = useState<string | null>(null)

    const createTaskHandler = () => {
        // 2. Проверяем, не пустая ли строка (trim убирает пробелы по краям)
        if (taskTitle.trim() !== "") {
            createTasks(taskTitle.trim())
            setTaskTitle("")
        } else {
            setError("Title is required!")
        }
    }


    return (
        <div>
            <div>
                <h3>{title}</h3>
                <div>
                    <input className={error?"error":""}
                        value={taskTitle}
                        onChange={(e) => setTaskTitle(e.currentTarget.value)}
                        onKeyDown={e => {
                            if (e.key === "Enter") {
                                createTaskHandler()
                            }
                        }}

                    />
                    <Button1 title={"+"} onClick={
                                             createTaskHandler
                                             // if(inputRef.current) {
                                             //     createTasks(inputRef.current.value)
                                             //     inputRef.current.value = "";
                                             // }
                                         }/>
                </div>
                {tasks.length === 0 ? (<p>"Tasks not"</p>) : <ul>
                    {tasks.map(t => {

                        const changeTaskStatusHandler = (e: ChangeEvent<HTMLInputElement>) => {
                            const newStatusValue = e.currentTarget.checked
                            changeTaskStatus(t.id, newStatusValue)
                        }

                        return (
                            <li key={t.id}>
                                <Button1 title={"x"} onClick={() => deleteTask(t.id)}/>
                                <input type={"checkbox"} checked={t.isDone} onChange={changeTaskStatusHandler}/>
                                <span>{t.title}</span>
                            </li>
                        )
                    })}
                </ul>}

                <div>
                    <Button1 title={"All"} onClick={() => changeFilter("all")}/>
                    <Button1 title={"Active"} onClick={() => changeFilter("active")}/>
                    <Button1 title={"Completed"} onClick={() => changeFilter("completed")}/>
                </div>
            </div>
            <Button1 title={"Delete All"} onClick={onDeleteTl}/>
            <div>{date}</div>

        </div>
    );
};
