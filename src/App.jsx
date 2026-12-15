import { Routes, Route} from "react-router-dom"
import Habits from "./pages/Habits"


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Habits />} />
      </Routes>
      {/* <Movies /> */}

      {/* <Habits /> */}
    </div>
  )
}

export default App