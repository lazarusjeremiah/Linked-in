import React from "react"
import "./App.css"
import Header from "./components/Header"
import Main from "./components/Main"
import MoreFriends from "./components/MoreFriends"
import Data from "./Data"

const App = () => {

  const findFriends = Data.map((friend) => {
    return (
      <MoreFriends 
        key={friend.id}
        img={friend.img}
        name={friend.name}
        service={friend.service}
        friends={friend.friends}
      />
    )
  })


  return (
    <div className="main">
       <Header /> 
       <Main />
       <div className="All-section">
         {findFriends}
       </div>
    </div>
  )
}

export default App;