import React, { useContext, useEffect, useState } from 'react'
import { dataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Home() {
    let { userData, setUserData, serverUrl } = useContext(dataContext)
    let navigate = useNavigate()

    const [tasks, setTasks] = useState([])
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [filter, setFilter] = useState("all") // all, completed, pending
    const [search, setSearch] = useState("")

    if (!userData) {
        navigate("/login")
        return null
    }

    const handleLogout = async () => {
        try {
            await axios.post(serverUrl + "/api/logout", {}, { withCredentials: true })
            setUserData(null)
            navigate("/login")
        } catch (error) {
            console.log(error)
        }
    }

    const fetchTasks = async () => {
        try {
            let query = `?q=${search}`
            if (filter !== "all") {
                query += `&status=${filter}`
            }
            const { data } = await axios.get(serverUrl + "/api/tasks" + query, { withCredentials: true })
            setTasks(data)
        } catch (error) {
            console.log(error)
        }
    }

    const handleCreateTask = async (e) => {
        e.preventDefault()
        try {
            await axios.post(serverUrl + "/api/tasks", { title, description }, { withCredentials: true })
            setTitle("")
            setDescription("")
            fetchTasks()
        } catch (error) {
            console.log(error)
        }
    }

    const handleUpdateTask = async (id, isCompleted) => {
        try {
            await axios.put(serverUrl + "/api/tasks/" + id, { isCompleted: !isCompleted }, { withCredentials: true })
            fetchTasks()
        } catch (error) {
            console.log(error)
        }
    }

    const handleDeleteTask = async (id) => {
        try {
            await axios.delete(serverUrl + "/api/tasks/" + id, { withCredentials: true })
            fetchTasks()
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchTasks()
    }, [search, filter])

    return (
        <div className="w-full min-h-screen bg-[#0d1818] p-8 font-sans text-white">
            <div className="max-w-4xl mx-auto">

                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">
                        Welcome, <span className='text-[#0ce0e7]'>{userData.firstName}</span>
                    </h1>
                    <button onClick={handleLogout} className="px-6 py-2 bg-red-600 rounded-lg hover:bg-red-700 transition duration-300 font-semibold shadow-lg">
                        Log Out
                    </button>
                </div>


                <div className="bg-[#1a2c2c] p-6 rounded-2xl shadow-xl mb-8 border border-[#2a4545]">
                    <h2 className="text-xl font-semibold mb-4 text-gray-200">Add New Task</h2>
                    <form onSubmit={handleCreateTask} className="flex flex-col gap-4">
                        <input
                            type="text"
                            placeholder="Task Title"
                            className="w-full p-3 bg-[#0d1818] rounded-lg border border-[#2a4545] focus:border-[#0ce0e7] focus:outline-none text-white transition"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                        <textarea
                            placeholder="Description (Optional)"
                            className="w-full p-3 bg-[#0d1818] rounded-lg border border-[#2a4545] focus:border-[#0ce0e7] focus:outline-none text-white transition h-24 resize-none"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                        <button type="submit" className="w-[150px] py-2 bg-[#0ce0e7] text-[#0d1818] font-bold rounded-lg hover:bg-[#0ac0c6] transition duration-300 self-end">
                            Add Task
                        </button>
                    </form>
                </div>


                <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        className="p-3 bg-[#1a2c2c] rounded-lg border border-[#2a4545] focus:border-[#0ce0e7] focus:outline-none text-white w-full md:w-1/2"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <select
                        className="p-3 bg-[#1a2c2c] rounded-lg border border-[#2a4545] focus:border-[#0ce0e7] focus:outline-none text-white cursor-pointer"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="all">All Tasks</option>
                        <option value="completed">Completed</option>
                        <option value="pending">Pending</option>
                    </select>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {tasks.map((task) => (
                        <div key={task._id} className={`p-5 rounded-xl border ${task.isCompleted ? 'border-green-500/30 bg-green-900/10' : 'border-[#2a4545] bg-[#1a2c2c]'} shadow-lg hover:shadow-2xl transition duration-300 flex flex-col justify-between`}>
                            <div>
                                <h3 className={`text-xl font-bold mb-2 ${task.isCompleted ? 'line-through text-gray-400' : 'text-white'}`}>{task.title}</h3>
                                <p className="text-gray-400 text-sm mb-4">{task.description}</p>
                            </div>
                            <div className="flex justify-between items-center mt-4 border-t border-[#2a4545] pt-4">
                                <span className={`text-xs px-2 py-1 rounded-full ${task.isCompleted ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                    {task.isCompleted ? 'Completed' : 'Pending'}
                                </span>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => handleUpdateTask(task._id, task.isCompleted)}
                                        className={`p-2 rounded-lg transition duration-200 ${task.isCompleted ? 'bg-orange-500/20 text-orange-400 hover:bg-orange-500/40' : 'bg-green-500/20 text-green-400 hover:bg-green-500/40'}`}
                                    >
                                        {task.isCompleted ? 'Undo' : 'Done'}
                                    </button>
                                    <button
                                        onClick={() => handleDeleteTask(task._id)}
                                        className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/40 transition duration-200"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {tasks.length === 0 && (
                        <div className="col-span-full text-center text-gray-500 py-10">
                            No tasks found. Start by adding one!
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Home