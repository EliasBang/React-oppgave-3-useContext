import "./App.css";
import TodoList from "./components/TodoList";
import AddTodo from "./components/AddTodo";
import TodoProvider from "./components/TodoProvider";
import ThemeProvider from "./components/ThemeProvider";
import ThemeSwitcher from "./components/ThemeSwitcher";

function App() {
  return (
    <>
      <section id="center">
        <ThemeProvider>
          <ThemeSwitcher />
        </ThemeProvider>

        <div>
          <h1 style={{ color: "#aa3bff" }}>To do:</h1>
        </div>
        <TodoProvider>
          <AddTodo />
          <table>
            <caption>
              One task at a time and it will all be gone very soon!
            </caption>
            <thead>
              <tr>
                <th scope="col">Id</th>
                <th scope="col">Task</th>
                <th scope="col">Done</th>
              </tr>
            </thead>
            <tbody>
              <TodoList />
            </tbody>
          </table>
        </TodoProvider>
      </section>
    </>
  );
}

export default App;
