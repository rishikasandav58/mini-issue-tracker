import { useState, useEffect } from "react";

function App() {

  const [issue, setIssue] = useState("");

  const [filter, setFilter] = useState("All");

  const [issues, setIssues] = useState(() => {
    const savedIssues = localStorage.getItem("issues");

    return savedIssues
      ? JSON.parse(savedIssues)
      : [];
  });

  const addIssue = () => {
    if (issue.trim() === "") return;

    const newIssue = {
      id: Date.now(),
      title: issue,
      status: "Open"
    };

    setIssues([...issues, newIssue]);

    setIssue("");
  };

  const deleteIssue = (id) => {
    const updatedIssues = issues.filter(
      (item) => item.id !== id
    );

    setIssues(updatedIssues);
  };

  const resolveIssue = (id) => {
    const updatedIssues = issues.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          status: "Closed"
        };
      }

      return item;
    });

    setIssues(updatedIssues);
  };

  const filteredIssues = issues.filter((item) => {
    if (filter === "All") return true;

    return item.status === filter;
  });


useEffect(() => {
  localStorage.setItem(
    "issues",
    JSON.stringify(issues)
  );
}, [issues]);


  return (
    <div style={{ padding: "20px" }}>
      <h1>Simple Issue Tracker</h1>

      <input
        type="text"
        placeholder="Enter issue"
        value={issue}
        onChange={(e) => setIssue(e.target.value)}
      />

      <button onClick={addIssue}>
        Add Issue
      </button>

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setFilter("All")}>
          All
        </button>

        <button
          onClick={() => setFilter("Open")}
          style={{ marginLeft: "10px" }}
        >
          Open
        </button>

        <button
          onClick={() => setFilter("Closed")}
          style={{ marginLeft: "10px" }}
        >
          Closed
        </button>
      </div>

      <ul>
        {filteredIssues.map((item) => (
          <li key={item.id} style={{ marginTop: "10px" }}>
            {item.title}

            <span style={{ marginLeft: "10px" }}>
              [{item.status}]
            </span>

            {item.status === "Open" && (
              <button
                onClick={() => resolveIssue(item.id)}
                style={{ marginLeft: "10px" }}
              >
                Resolve
              </button>
            )}

            <button
              onClick={() => deleteIssue(item.id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
