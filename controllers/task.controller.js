let Task = []

export const getTasks = (req, res) => {
    return res.status(200).json(Task)
}

export const postTask = (req, res) => {
    try {
        const {title, completed} = req.body
        
        if (!title) return res.status(400).json({message: "Please title your task."});
        
        const newTask = {
            id: Date.now(),
            title,
            completed: completed > 0? true : false
        }
        
        Task.push(newTask)
        
        return res.status(201).json({message: "New Task for you.", task: newTask})
        
    } catch (error) {
        if (error) {
            res.status(500).json({message: "Error creating your Task"})
        }
    }}
    
    export const updateTask = (req, res) => {
        try {
        const { title, completed} = req.body
        const id = req.params.id
        
        if (!id.slice(1)) return res.status(400).json({message: "Can't Update this task."})
        
        let taskToUpdate = Task.find((task) => task.id === Number(id.slice(1)))
            
        if (!taskToUpdate) return res.status(400).json({message: "This task does not exists."})
            
            
        taskToUpdate = {
            id: Number(id.slice(1)), title, completed
        }
            
        Task = Task.filter((task) => task.id !== Number(id.slice(1))),

        Task.push(taskToUpdate)        
       return res.status(200).json({message: "Task Updated Successfully."})
} catch (error) {
    if (error) return res.status(400).json({message: "Error updating Task.", error: `${error.message}`})
}
}

export const deleteTask = (req, res) => {
    try {
        const { id} = req.params
        const reqId = Number(id.slice(1))

        if (!reqId) {
            return res.status(400).json({message: "Can't delete task."})
        }

        Task = Task.filter((task) => task.id !== reqId)

        return res.status(201).json({message: "Task deleted succefully!", task: Task})
    } catch (error) {
        if (error) {
            return res.status(400).json({message: "Task Was not deleted.", error: error.message })
        }
    }
}