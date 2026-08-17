import students from "./data"
import Counter from "./components"
function App(){

  
  //function getStatus(marks,attendance){
  //   if(marks>50 && attendance>60){
  //     return "Pass";
  //   }
  //   else if(marks>50 && attendance<=60){
  //     return "Attendance Shortage";
  //   }
  //   else
  //     return "Fail";
  // }
  return (
    // <table border="1">
    //   <thead>
    //     <th>Name</th>
    //     <th>Course</th>
    //     <th>Marks</th>
    //     <th>Attendance</th>
    //     <th>Final Status</th>
    //   </thead>
    //   <tbody>
    //     {students.map((students)=>(
    //       <tr key={students.id}>
    //         <td>{students.name}</td>
    //         <td>{students.marks}</td>
    //         <td>{students.course}</td>
    //         <td>{students.attendance}</td>
    //         <td>{getStatus(students.marks, students.attendance)}</td>
    //      </tr>
    //     ))}
    //   </tbody>
    // </table>
    <>
      <Counter/>
    </>

    
  )
}

export default App