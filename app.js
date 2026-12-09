const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true}));

function renderPage(resultHtml = '') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f2f4f8; display: flex; justify-content: center; padding: 40px 16px; }
    .card { background: #fff; padding: 28px; border-radius: 12px; box-shadow: 0 4px 14px rgba(0,0,0,.1); width: 100%; max-width: 380px; }
    h1 { margin-top: 0; font-size: 22px; text-align: center; }
    label { display: block; margin: 14px 0 6px; font-weight: bold; }
    input { width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 6px; font-size: 16px; box-sizing: border-box; }
    button { width: 100%; margin-top: 20px; padding: 12px; background: #3b82f6; color: #fff; border: none; border-radius: 6px; font-size: 16px; cursor: pointer; }
    button:hover { background: #2563eb; }
    .result { margin-top: 20px; padding: 14px; border-radius: 6px; text-align: center; font-weight: bold; }
    .belownormal { background: #bfdbfe; color: #1e3a8a; }
    .normal { background: #bbf7d0; color: #14532d; }
    .abovenormal { background: #fef08a; color: #713f12; }
    .obese { background: #fecaca; color: #7f1d1d; }
    .error { background: #fecaca; color: #7f1d1d; }
  </style>
</head>
<body>
  <div class="card">
    <h1>BMI Calculator</h1>
    <form method="POST" action="/calculate-bmi">
      <label for="weight">Weight (kg)</label>
      <input type="text" id="weight" name="weight" placeholder="e.g. 70">
      <label for="height">Height (m)</label>
      <input type="text" id="height" name="height" placeholder="e.g. 1.75">
      <button type="submit">Calculate</button>
    </form>
    ${resultHtml}
  </div>
</body>
</html>`;
}

app.get('/', (req, res) => {
    res.send(renderPage());
});

app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (!req.body.weight || !req.body.height || 
        !Number.isFinite(weight) || !Number.isFinite(height) ||
        weight <= 0 || height <= 0) {
            return res.status(400).send(
                renderPage('<div class="result error">Please enter valid numbers for weight and height</div>')
            );
        }

    const bmi = weight / (height * height);

    let category, cssClass;
    if (bmi < 18.5)    { category = 'Below normal'; cssClass = 'belownormal'; }
    else if (bmi < 25)    { category = 'Normal weight'; cssClass = 'normal'; }
    else if (bmi < 30)    { category = 'Above weight'; cssClass = 'abovenormal'; }
    else if (bmi >= 30)   { category = 'Obese'; cssClass = 'obese'; }

    res.send(
        renderPage(`<div class="result ${cssClass}">Your BMI: ${bmi.toFixed(1)} — ${category}</div>`)
    );
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});