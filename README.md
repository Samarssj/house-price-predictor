# Havenly — House Price Predictor

Havenly is a real-estate inspired house price intelligence dashboard. It turns a small set of property signals—bedrooms, bathrooms, and interior space—into a fast valuation estimate and a visual pricing curve that shows how the estimate changes as a home becomes larger.

> **Important:** This project is a product demonstration. The current prediction endpoint uses a transparent weighted formula rather than a trained machine-learning model, and the sign-in flow uses hardcoded demo credentials. Do not use either approach for production decisions without replacing them with secure authentication and a validated model.

use these credentials 


user - admin

password- password

## Product preview

The interface is designed as a private valuation workspace rather than a generic form. A dark-green real-estate hero panel establishes the property context, while the dashboard pairs a focused home profile form with high-signal valuation metrics and an interactive pricing curve.

![Havenly house price intelligence dashboard](./hero-house.jpg)

The hero image is sourced from MyDomaine's modern architecture homes feature [1] and is included for demonstration purposes.

## Features

| Capability | Description |
| --- | --- |
| **Real-estate dashboard UI** | Responsive, editorial visual language with a forest, sage, cream, and terracotta palette. |
| **Property valuation** | Sends bedrooms, bathrooms, and square footage to the `/predict` API and renders the resulting estimate. |
| **Pricing curve** | Uses Chart.js to plot estimated value across a range of interior sizes while highlighting the current property. |
| **Valuation metrics** | Shows estimated value, price per square foot, and an illustrative 30-year monthly payment estimate. |
| **Demo sign-in flow** | Preserves the original demo access flow with `admin` / `password` credentials. |
| **Responsive behavior** | Adapts the dashboard grid, chart, hero, and controls for tablet and mobile screens. |
| **Accessible interactions** | Uses semantic form labels, focus states, dialog semantics, live status messaging, and reduced-motion support. |

## Technology stack

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/Chart.js-F5788D?style=for-the-badge&logo=chartdotjs&logoColor=white" alt="Chart.js" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

| Layer | Technology | Role |
| --- | --- | --- |
| Presentation | HTML5, CSS3, vanilla JavaScript | Builds the responsive Havenly dashboard, modal sign-in flow, form state, metric cards, and interaction states. |
| Visualization | Chart.js [2] | Renders the pricing sensitivity line chart and highlights the submitted property. |
| API | Node.js [3] and Express [4] | Hosts static assets and exposes the `POST /predict` endpoint. |
| Styling | Google Fonts: DM Sans and Playfair Display [5] | Provides the clean UI typography and editorial real-estate display treatment. |
| Hosting | Vercel [6] | Routes static assets and the Express serverless function through `vercel.json`. |

## User flow

```mermaid
flowchart LR
    A[Open Havenly] --> B{Signed in?}
    B -- No --> C[Open demo sign-in]
    C --> D{Credentials valid?}
    D -- No --> C
    D -- Yes --> E[Unlock valuation workspace]
    B -- Yes --> E
    E --> F[Enter bedrooms, bathrooms, and square footage]
    F --> G[Submit valuation]
    G --> H[POST /predict]
    H --> I[Receive estimated price]
    I --> J[Update metric cards]
    I --> K[Plot pricing curve]
    K --> L[Highlight current property]
```

## Architecture

The application follows a deliberately small full-stack structure. The browser owns presentation and chart rendering, while the Express server owns the prediction boundary. Keeping the formula behind an API makes it possible to replace the demo calculation with a trained model later without redesigning the interface.

```mermaid
flowchart TB
    subgraph Browser[Client browser]
        UI[index.html\nHavenly dashboard]
        Form[Property form\nvalidation + sign-in state]
        Chart[Chart.js\npricing curve]
        UI --> Form
        Form --> Chart
    end

    subgraph Runtime[Node runtime]
        Express[Express app\nserver.js]
        Static[Static asset serving]
        Predict[POST /predict]
        Formula[Transparent weighted formula]
        Express --> Static
        Express --> Predict
        Predict --> Formula
    end

    Browser -->|JSON request| Predict
    Formula -->|price response| Browser
    Browser -->|GET /| Static
```

### Request and response contract

The current prediction request is intentionally small:

```http
POST /predict
Content-Type: application/json
```

```json
{
  "bedrooms": 3,
  "bathrooms": 2,
  "sqft": 1850
}
```

The endpoint responds with:

```json
{
  "price": 247500
}
```

## Prediction model

The demo model is a transparent linear formula:

```text
price = 50,000 + (bedrooms × 10,000) + (bathrooms × 5,000) + (sqft × 50)
```

The pricing curve reuses the same formula in the browser to calculate a sequence of values across a square-footage range. This keeps the visualization aligned with the API response and makes the relationship between property size and estimated value easy to inspect.

For a production implementation, replace the formula with a validated regression or gradient-boosted model trained on local comparable sales. The API contract can remain stable while the model implementation evolves.

## Project structure

```text
house-price-predictor/
├── index.html       # Havenly UI, modal flow, prediction request, and pricing chart
├── server.js        # Express server and POST /predict endpoint
├── hero-house.jpg   # Demonstration real-estate hero asset
├── vercel.json      # Vercel routing configuration
├── package.json     # Runtime scripts and dependencies
├── package-lock.json
└── README.md        # Product, stack, flow, and architecture documentation
```

## Run locally

Requirements: Node.js 18 or newer and npm.

```bash
git clone https://github.com/Samarssj/house-price-predictor.git
cd house-price-predictor
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

Use the demo credentials below to unlock the valuation form:

| Field | Value |
| --- | --- |
| Username | `admin` |
| Password | `password` |

## Deploy to Vercel

The repository includes a `vercel.json` configuration that serves `index.html` as a static asset and routes `/predict` to the Express serverless function [6].

1. Import the repository into Vercel.
2. Keep the default build and output settings.
3. Deploy the project.
4. Replace the demo authentication and formula before using it with real users or property decisions.

## Security and production notes

The sign-in flow is intentionally client-side and uses hardcoded credentials for demonstration only. It does not provide authentication, authorization, password storage, session management, or protection of private data. A production version should use a server-side identity provider, hashed credentials, secure cookies, CSRF protection, rate limiting, and input validation at the API boundary.

The current model is also not a market-accurate valuation tool. Real-world estimates require a geographically relevant dataset, feature engineering, model evaluation, uncertainty ranges, monitoring, and clear disclosure of the model's limitations.

## References

[1]: https://www.mydomaine.com/modern-architecture-homes-4846536 "MyDomaine: Modern Architecture Homes"
[2]: https://www.chartjs.org/ "Chart.js documentation"
[3]: https://nodejs.org/en/docs "Node.js documentation"
[4]: https://expressjs.com/ "Express documentation"
[5]: https://fonts.google.com/ "Google Fonts"
[6]: https://vercel.com/docs "Vercel documentation"
