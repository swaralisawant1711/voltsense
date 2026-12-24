# VoltSense – Smart Electricity Consumption & Bill Estimator

A beginner-friendly front-end prototype for the Build Setu 2026 hackathon.

## Features
- Add household appliances with power rating, operating hours and quantity.
- Calculate estimated daily and 30-day energy consumption (kWh).
- Estimate energy cost using a user-entered tariff.
- Display appliance-wise usage in a chart.
- Show basic rule-based energy-saving insights.
- Remove appliances and reset the demo.

## Run locally
1. Download and extract the ZIP file.
2. Open the `voltsense_project` folder in Visual Studio Code.
3. Open `index.html` in a browser. Recommended: install the **Live Server** extension in VS Code, right-click `index.html`, then choose **Open with Live Server**.
4. Internet is required for the Chart.js CDN and Google Fonts. The calculator itself runs in the browser.

## Publish with GitHub
1. Sign in to GitHub and create a new repository named `voltsense`.
2. In VS Code, open the project folder.
3. Open Terminal → New Terminal.
4. Run these commands (replace the URL with your own repository URL):

```bash
git init
git add .
git commit -m "Initial VoltSense prototype"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/voltsense.git
git push -u origin main
```

5. On GitHub, open the repository → Settings → Pages.
6. Under Build and deployment, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
7. Wait a few minutes. GitHub will show your public website URL in the Pages section.

## Important limitations
- This is a demo estimator, not a certified electricity bill calculator.
- It uses appliance details entered by the user; it does not read a real smart meter.
- The monthly estimate assumes 30 days and a single flat per-unit tariff.
- The current insights are rule-based, not machine-learning predictions.
- Actual electricity bills may include tariff slabs, fixed charges, taxes, duties and other adjustments.

## Suggested next improvements
1. Save appliance data between visits using local storage.
2. Add user accounts and a database.
3. Support tariff slabs and fixed charges for a selected electricity provider.
4. Import historical meter readings from CSV.
5. Train and evaluate a prediction model using genuine historical data.
