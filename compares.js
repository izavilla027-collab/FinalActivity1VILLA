function computeScores() {
  // weights
  const weightTalent = 0.3;
  const weightProd = 0.2;
  const weightGown = 0.5;

  const contestants = [];

  // Loop through 3 contestants
  for (let i = 1; i <= 3; i++) {
    const talent = parseFloat(document.getElementById(`talent{i}`).value) || 0;
    const prod = parseFloat(document.getElementById(`prod{i}`).value) || 0;
    const gown = parseFloat(document.getElementById(`gown{i}`).value) || 0;

    const total = (talent * weightTalent) + (prod * weightProd) + (gown * weightGown);

    contestants.push({
      name: `Contestant ${i}`,
      total: total
    });
  }

  // Sort highest to lowest
  contestants.sort((a, b) => b.total - a.total);

  // Display results
  let output = "<table border='1' cellpadding='8'>";
  output += "<tr><th>Rank</th><th>Name</th><th>Total Score</th></tr>";
  contestants.forEach((c, index) => {
    output += `<tr>
      <td>${index + 1}</td>
      <td>${c.name}</td>
      <td>${c.total.toFixed(2)}</td>
    </tr>`;
  });
  output += "</table>";

  document.getElementById("result").innerHTML = output;
}
