import { useState } from "react";
import SaveStudent from "./logicalPractice.jsx";
import DisplayStudent from "./LogicalPractice2.jsx";
import SummaryContainer from "./Logicalpractice3.jsx";

function App() {
  const [student, setStudent] = useState([]);

  return (
    <div className="ComponentConatiner">
      <div className="Container-student">
        <SaveStudent onSaveStudent={setStudent} />
        <SummaryContainer studentToDisplay={student} />;
      </div>
      <DisplayStudent registeredStudent={student} />
    </div>
  );
}

export default App;
