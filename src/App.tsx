import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import { investments } from "./data/investments";

type GroupKey = "region" | "asset";

function App() {
  const [groupBy, setGroupBy] = useState<GroupKey>("region");
  const [subGroupBy, setSubGroupBy] = useState<GroupKey>("asset");

  const groups = [
    ...new Set(investments.map((item) => item[groupBy])),
  ];

  return (
    <div className="app">
      <Header title="Investment Grouping Tool" />

      <section className="dataset-section">
        <h2>Investment Dataset</h2>

        <p className="description">
          Complete list of available investments.
        </p>

        <table className="investment-table">
          <thead>
            <tr>
              <th>Fund</th>
              <th>Region</th>
              <th>Asset Class</th>
              <th>Returns</th>
            </tr>
          </thead>

          <tbody>
            {investments.map((item) => (
              <tr key={item.id}>
                <td>{item.fund}</td>
                <td>{item.region}</td>
                <td>{item.asset}</td>
                <td>{item.returns}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="grouping-section">
        <h2>Organise Investments</h2>

        <p className="description">
          Select columns to create groups and subgroups.
        </p>

        <div className="controls">
          <div>
            <label>Group By</label>

            <select
              value={groupBy}
              onChange={(e) =>
                setGroupBy(e.target.value as GroupKey)
              }
            >
              <option value="region">Region</option>
              <option value="asset">Asset Class</option>
            </select>
          </div>

          <div>
            <label>Subgroup By</label>

            <select
              value={subGroupBy}
              onChange={(e) =>
                setSubGroupBy(e.target.value as GroupKey)
              }
            >
              <option value="asset">Asset Class</option>
              <option value="region">Region</option>
            </select>
          </div>
        </div>

        <h2>Grouping Results</h2>

        {groups.map((group) => {
          const groupInvestments = investments.filter(
            (item) => item[groupBy] === group
          );

          const subGroups = [
            ...new Set(
              groupInvestments.map((item) => item[subGroupBy])
            ),
          ];

          return (
            <div className="group-card" key={group}>
              <h3>{group}</h3>

              {subGroups.map((subGroup) => {
                const subGroupInvestments = groupInvestments.filter(
                  (item) => item[subGroupBy] === subGroup
                );

                return (
                  <div className="subgroup-card" key={subGroup}>
                    <h4>{subGroup}</h4>

                    <table className="result-table">
                      <thead>
                        <tr>
                          <th>Fund</th>
                          <th>Region</th>
                          <th>Asset Class</th>
                          <th>Returns</th>
                        </tr>
                      </thead>

                      <tbody>
                        {subGroupInvestments.map((item) => (
                          <tr key={item.id}>
                            <td>{item.fund}</td>
                            <td>{item.region}</td>
                            <td>{item.asset}</td>
                            <td>{item.returns}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          );
        })}
      </section>
    </div>
  );
}

export default App;