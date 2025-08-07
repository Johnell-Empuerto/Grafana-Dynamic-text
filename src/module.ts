import { PanelPlugin } from '@grafana/data';
import { SimpleOptions } from './types';
import { CustomCodePanel } from './components/CustomCodePanel';

export const plugin = new PanelPlugin<SimpleOptions>(CustomCodePanel).setPanelOptions((builder) => {
  return builder
    .addTextInput({
      path: 'htmlContent',
      name: 'HTML Content',
      description: 'Enter your custom HTML code',
      defaultValue: `<div class="review-panel-container">
  <div class="container-review">
    <div class="review-panel">
      <div class="review-stats">Review<br />Count / Average Rate</div>
      <div id="reviewStats">{{data}}</div>
      <button class="view-button" id="viewButton">View Reviews</button>
    </div>
  </div>
  <div id="input-form" style="display: none;">
    <input type="text" id="orgName" placeholder="organization name" />
    <textarea id="comments" placeholder="comments"></textarea>
    <select id="score">
      <option value="1">1</option>
      <option value="2">2</option>
      <option value="3">3</option>
      <option value="4">4</option>
      <option value="5">5</option>
    </select>
    <button class="view-button" id="submitButton">review</button>
    <div class="details-panel" id="detailsPanel">
      <p id="goodReviews">good: Bob, very good! john</p>
      <p id="badReviews">bad: not enough</p>
    </div>
  </div>
</div>`,
      settings: {
        multiline: true,
        useTextarea:true,
        rows: 20,
      },
    })
    .addTextInput({
      path: 'cssContent',
      name: 'CSS Content',
      description: 'Enter your custom CSS code',
      defaultValue: `.review-panel-container {
  display: flex;
  flex-direction: row;
  justify-content: center;
  width: 100%;
  gap: 50px;
}
.review-panel {
  border: 2px solid #00f;
  padding: 20px;
  width: 200px;
  background-color: #e0ffe0;
  text-align: center;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
}
#input-form {
  display: none;
  border: 2px solid #00f;
  padding: 20px;
  width: 250px;
  background-color: #ffffff;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-family: sans-serif;
}
#input-form input,
#input-form textarea,
#input-form select {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
  background-color: #f9f9f9;
}
#input-form textarea {
  min-height: 60px;
}
.details-panel {
  padding: 15px;
  background-color: #f5f5f5;
  border-radius: 8px;
  font-size: 14px;
  color: #333;
  border: 1px solid #ccc;
}
.view-button {
  background-color: #00f;
  color: #fff;
  padding: 10px 20px;
  border: none;
  cursor: pointer;
  border-radius: 10px;
}
.view-button:hover {
  background-color: #0000cc;
}
.review-stats {
  font-size: 18px;
  color: #333;
  font-weight: bold;
}
#reviewStats {
  font-size: 28px;
  color: #f00;
  font-weight: bold;
  margin: 10px 0;
}`,
      settings: {
        multiline: true,
        useTextarea:true,
        rows: 20,
      },
    })
    .addTextInput({
      path: 'jsContent',
      name: 'JavaScript Content',
      description: 'Enter your custom JavaScript code',
      defaultValue: `let reviewCount = 2;
let totalScore = 2.2;
let avgRate = totalScore / reviewCount;
let goodReviews = ["Bob", "very good! john"];
let badReviews = ["not enough"];

function updateStats() {
  document.getElementById("reviewStats").textContent = \`\${reviewCount} / \${avgRate.toFixed(1)}\`;
}

function showDetails() {
  const inputForm = document.getElementById("input-form");
  inputForm.style.display = inputForm.style.display === "flex" ? "none" : "flex";
}

function submitReview() {
  const orgName = document.getElementById("orgName").value;
  const comments = document.getElementById("comments").value;
  const score = parseInt(document.getElementById("score").value);

  if (orgName && comments && score) {
    reviewCount++;
    totalScore += score;
    avgRate = totalScore / reviewCount;

    if (score >= 3) {
      goodReviews.push(\`\${comments} \${orgName}\`);
      document.getElementById("goodReviews").textContent = \`good: \${goodReviews.join(", ")}\`;
    } else {
      badReviews.push(\`\${comments} \${orgName}\`);
      document.getElementById("badReviews").textContent = \`bad: \${badReviews.join(", ")}\`;
    }

    updateStats();
    document.getElementById("orgName").value = "";
    document.getElementById("comments").value = "";
    document.getElementById("score").value = "3";
  }
}

updateStats();`,
      settings: {
        multiline: true,
        useTextarea:true,
        rows: 20,
      },
    });
});
