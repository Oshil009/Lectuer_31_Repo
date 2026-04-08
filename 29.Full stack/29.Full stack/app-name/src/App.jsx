import CreateTodos from "./components/CreateTodos"
import TodosList from "./components/TodosList"


const App = () => {
  return (
    <div>
      <h2>My Todos List</h2>
      <TodosList/>
      <CreateTodos/>

    </div>
  )
}

export default App