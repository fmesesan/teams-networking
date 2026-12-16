var teams = [
  { group: "Group A", members: "Adela, Nicolae, Viorel", name: "Demo", url: "https://fmesesan.github.io/" },
  {
    group: "Group B",
    members: "Flaviu, Darius, Matei",
    name: "Demo",
    url: "https://fmesesan.github.io/fancy-attempt/index.html"
  }
];

function createTable() {
  const tableTpl = `
<table border ="1">
  <thead>
    <tr>
      <th>Group</th>
      <th>Members</th>
      <th>Project Name</th>
      <th>Project URL</th>
    </tr>
  </thead>
  <tbody>
  </tbody>
</table>
`;
  document.body.innerHTML = tableTpl;
}

function populateTable() {
  const rows = teams.map(team => {
    const row = `  <tr>
      <td>${team.group}</td>
      <td>${team.members}</td>
      <td>${team.name}</td>
      <td><a href="${team.url}" target="_blank">${team.url}</a></td>
  </tr>`;
    return row;
  });
  document.querySelector("tbody").innerHTML = rows.join("");
}

createTable();
populateTable();
