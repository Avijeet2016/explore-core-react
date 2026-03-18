// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
import ToDo from './ToDo';
import Actor from './Actor';
import Singer from './Singers';
import Library from './Library';

function App() {
  // const time = 50;
  const actors = ['Salman', 'Shahrukh', 'Amir'];
  const singers = [
    {id: 1, name: "Nochiketa", age: 60},
    {id: 2, name: "Kumar Sanu", age: 65},
    {id: 3, name: "Imran", age: 40}
  ]
  const books = [
    {id: 1, name: "Physics", price: 240},
    {id: 2, name: "Chemistry", price: 290},
    {id: 3, name: "Math", price: 270},
    {id: 4, name: "Biology", price: 250}
  ]
  return (
    <>

    <Library books={books}></Library>

    {/* {
      singers.map(singer => <Singer key={singer.id} singer={singer}></Singer>)
    } */}


    {/* {
      actors.map(actor => <Actor key={actor} actor={actor}></Actor>)
    } */}

    {/* <ToDo task="Learn React" isDone={true} time={time}></ToDo>
    <ToDo task="Learn JS" isDone={false}></ToDo>
    <ToDo task="Learn HTML" isDone={true} time={time}></ToDo> */}

    {/* <h1>GTruearted</h1>
    <Person></Person>
    <Developer name="Avijeet" tech="JS"></Developer>
    <Developer name="Bipro" tech="HTML"></Developer>
    <Player name="Virat Kohli" run="10000"></Player>
    <Player name="Sachin"></Player> */}
    </>
  )
}

const personStyle = {
  color: 'green',
  textAlign: 'right'

}

function Developer(props) {
  console.log(props);
  return (
    <div style={{
      border: '1px solid yellow',
      backgroundColor: 'gray'
    }}>
      <p>Developer Name: {props.name}</p>
      <p>Technology: {props.tech}</p>
    </div>
  )
}

function Player({name, run = "10" }) {
  return (
    <div style={{
      border: '1px solid blue',
      borderRadius: "20px"  
    }}>
      <p>Player Name: {name}</p>
      <p>Player Run: {run}</p>
    </div>
  )
}


function Person() {
  return (
    <p style={personStyle} className='person'>I am a Person</p>
  )
}


export default App
