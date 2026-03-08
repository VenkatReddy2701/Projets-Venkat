import React from "react";
import Card from "./components/Card";

const App = () => {
  const teamTasks = [
    {
        id: 1,
        name: "Venkat",
        team: "Frontend",
        yesterdayTask: "Created user onboarding flow",
        todayTask: "Connect backend to onboarding screens",
        blockers: "",
       
    },
    {
      id: 2,
      name: "Hemanth trioo",
      team: "Frontend",
      yesterdayTask: "Fixed bugs in task manager module",
      todayTask: "Write unit tests for components",
      blockers: null, 
    },
    {
      id: 3,
      name: "Vinay lee",
      team: "Frontend",
      yesterdayTask: "Login page design",
      todayTask: "Dashboard design",
      blockers: "Design",
    },
    {
      id: 4,
      name: "Hanith honey",
      team: "Backend",
      yesterdayTask: "Reviewed merge requests",
      todayTask: "Refactor context API for state management",
      blockers: null,
    },
    {
      id: 5,
      name: "Kiran bedi",
      team: "Backend",
      yesterdayTask: "Database schema update",
      todayTask: "Writing queries",
      blockers: "Permission issues",
    },
    {
      id: 6,
      name: "Nithish sunny",
      team: "Backend",
      yesterdayTask: "Project planning",
      todayTask: "Sprint setup",
      blockers: null,
    },
    {
        id: 7,
        name: " Sai George",
        team: "Design",
        yesterdayTask: "Optimize UI for mobile",
        todayTask: "Deploying to production",
        blockers: "Server",
    },
    {
      id: 8,
      name: "Dhanush pandu",
      team: "Design",
      yesterdayTask: "Created wireframes",
      todayTask: "Working on prototypes",
      blockers: "",
    },
    {
      id: 9,
      name: "Vijay shinde",
      team: "Design",
      yesterdayTask: "Set up CI/CD",
      todayTask: "Code reviews",
      blockers: "Merge conflicts",
    },
  ];

  // Group by teams
  const groupedTeams = {
    Frontend: teamTasks.filter(task => task.team === "Frontend"),
    Backend: teamTasks.filter(task => task.team === "Backend"),
    Design: teamTasks.filter(task => task.team === "Design")
  };

  // Gradient backgrounds
  const gradients = {
    Frontend: "linear-gradient(to right,rgb(18, 186, 237),rgb(17, 216, 203))",
    Backend: "linear-gradient(to right,rgba(232, 25, 236, 0.58),rgba(183, 234, 17, 0.26))",
    Design: "linear-gradient(to right,rgba(237, 21, 21, 0.59),rgb(190, 226, 26))"
  };

  return (
    <div className='header text-center'>
      <h1><b>STANDUP BOARD</b></h1>
    <div className="container mt-4">
      {Object.entries(groupedTeams).map(([team, members]) => (
        <div key={team} className="p-4 mb-4 rounded" style={{ background: gradients[team], border: '2px solid #333' }}>
          <h3 className="text-center mb-4">{team} Team</h3>
          <div className="row justify-content-center">
            {members.map(member => (
              <div className="col-md-4 mb-4" key={member.id}>
                <Card teamTasks={member} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
    </div>
  );
};

export default App;
