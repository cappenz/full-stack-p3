import { useEffect, useState } from 'react'
import axios from 'axios' // Make sure you've run: npm install axios
import './App.css'


// ============================================
// Main App
// ============================================

function App() {
  //const [greeting, setGreeting] = useState("Loading...")
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/classes')
    //loading in the back end
      .then(res => {
        setData(res.data)
      })
      .catch(err => {
        console.error("Error fetching data:", err);
      })  
  });

  return (
    //loading things in
  <div className="app-layout">
    <ListClasses data={data} />
    <NewClass onClassesChange={setData}/>
  </div>)
}


// ============================================
// showing classes
// ============================================
function ListClasses({data}){

  // If no data, return
  if ( data.length == 0 ) {
    return;
  }

  return(    
        <div>
          {data.map(({ classname, grade }) => (
            <div className="classbox">
            <div>{classname} <br></br> {grade} </div>
            </div>
          ))}
        </div>
  )
}

export default App

// ============================================
// Class updating functions
// ============================================

function NewClass({ onClassesChange }){
  //loading buttons
  const buttons = [
    { id: 'create', label: 'create' },
    { id: 'save', label: 'save' },
    { id: 'delete', label: 'delete' }, ]
//use states for things
  const [classinput, setClassInput] = useState('');
  const [gradeinput, setGradeInput] = useState('');

//making buttons
  function buttoncreate(id, label ){
    console.log("create button responding: ", label)
//button functions
    if (label == "create"){ 
      axios.put('http://localhost:5000/api/classes', [classinput, gradeinput])
      .then(res => {
        console.log("we have put!")
      })
      }
    if (label == "delete"){
      axios.delete('http://localhost:5000/api/classes')
        .then(res => {
          console.log("we have delete!")
        })
    }
    if (label == "save")
      axios.put('http://localhost:5000/api/classes', [classinput, gradeinput])
    .then(res => {
      console.log("we have put!")
  
    })

  }
  return(
    <div className="newbox">

      <div className="entry_container">
        <input
          id="class_input"
          type="text"
          placeholder="Put the Class name here"
          classvalue={classinput} 
          onChange={(e) => setClassInput(e.target.value)} 
        />
        <input
          id="class_input"
          type="text"
          gradevalue={gradeinput} 
          onChange={(e) => setGradeInput(e.target.value)} 
          placeholder="put your corresponding grade here" 
        />

        <br></br> 
        {buttons.map(({ id, label }) => (
          <button
            type="button"
            key={id}
            className={`input_button ${id}`}
            onClick={() => 
              {buttoncreate(id, label)} }
          >
              {label}
          </button>
        ))}
      </div>
    </div>
  )
}

