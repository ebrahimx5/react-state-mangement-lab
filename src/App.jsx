import { useState } from "react";
import "./App.css";

function App() {
  const [team, setTeam] = useState([]);
  const [money, setMoney] = useState(100);
  const [deletedFighter, setDeletedFighter] = useState([]);
  const [zombiFighter, setZombiFighter] = useState([
    {
      id: 1,
      name: "Survivor",
      price: 12,
      strength: 6,
      agility: 4,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png",
    },
    {
      id: 2,
      name: "Scavenger",
      price: 10,
      strength: 5,
      agility: 5,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png",
    },
    {
      id: 3,
      name: "Shadow",
      price: 18,
      strength: 7,
      agility: 8,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png",
    },
    {
      id: 4,
      name: "Tracker",
      price: 14,
      strength: 7,
      agility: 6,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png",
    },
    {
      id: 5,
      name: "Sharpshooter",
      price: 20,
      strength: 6,
      agility: 8,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png",
    },
    {
      id: 6,
      name: "Medic",
      price: 15,
      strength: 5,
      agility: 7,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png",
    },
    {
      id: 7,
      name: "Engineer",
      price: 16,
      strength: 6,
      agility: 5,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png",
    },
    {
      id: 8,
      name: "Brawler",
      price: 11,
      strength: 8,
      agility: 3,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png",
    },
    {
      id: 9,
      name: "Infiltrator",
      price: 17,
      strength: 5,
      agility: 9,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png",
    },
    {
      id: 10,
      name: "Leader",
      price: 22,
      strength: 7,
      agility: 6,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png",
    },
  ]);

  const handleAddFighter = (fighter) => {
    if (money < fighter.price) {
      return alert("Not Enough Money");
    }

    const newTeam = [...team, fighter];
    setTeam(newTeam);
    setMoney(money - fighter.price);
    removeFighter(fighter);
  };

  const removeFighter = (oneFighter) => {
    const filteredFighters = [];
    for (let deleteFighter of zombiFighter) {
      if (deleteFighter.id !== oneFighter.id) {
        filteredFighters.push(deleteFighter);
      }
    }
    setZombiFighter(filteredFighters);
    setDeletedFighter([...deletedFighter, oneFighter]);
  };

  const removeTeam = (deletedTeam) => {
    setTeam(team.filter((oneTeam) => oneTeam.id !== deletedTeam.id));
    setZombiFighter([...zombiFighter, deletedTeam]);
    setMoney(money + deletedTeam.price);
  };

  let totalAgility = 0;
  let totalStrength = 0;
  for (let oneTeam of team) {
    totalStrength += oneTeam.strength;
    totalAgility += oneTeam.agility;
  }

  return (
    <>
      <h1> Zombie Fighter </h1>

      <h2> Money : {money}</h2>
      <h2> Team strength : {totalStrength} </h2>
      <h2> Team Agility : {totalAgility}</h2>

      <h1>Zombie Fighter</h1>

      <h2>Team</h2>
      <div className="teamList">
        {team.length > 0 ? (
          team.map((oneTeam) => (
            <ul key={oneTeam.id}>
              <li>
                <img src={oneTeam.img} alt="Team img" />
                <p>
                  <strong>{oneTeam.name}</strong>
                </p>
                <p>Money : {oneTeam.price}</p>
                <p>Team strength : {oneTeam.strength}</p>
                <p>Team Agility : {oneTeam.agility}</p>
                <button onClick={() => removeTeam(oneTeam)}> Remove </button>
              </li>
            </ul>
          ))
        ) : (
          <p>pick some members</p>
        )}
      </div>

      <hr />
      <h2>Fighter</h2>
      <div className="fighterList">
        {zombiFighter.map((oneFighter) => (
          <ul key={oneFighter.id}>
            <li>
              <p>
                <img src={oneFighter.img} alt="Zombie Fighter img " />
              </p>
              <p>
                <strong>{oneFighter.name}</strong>
              </p>
              <p> Price : {oneFighter.price}</p>
              <p> Strength : {oneFighter.strength}</p>
              <p> Agility : {oneFighter.agility}</p>
              <button onClick={() => handleAddFighter(oneFighter)}>
                {" "}
                Add{" "}
              </button>
            </li>
          </ul>
        ))}
      </div>
    </>
  );
}

export default App;
