export default function ToDo({task, isDone, time=0}) {
    // return isDone? <li>Done: {task} Duration: {time}</li> : <li>Pending: {task}</li>;
    return isDone && <li>Done: {task} Duration: {time}</li>
}