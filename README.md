# Google Maps Leads Data Extraction

![License](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg)
![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=flat&logo=nestjs&logoColor=white)
![Puppeteer](https://img.shields.io/badge/puppeteer-%2340B5A4.svg?style=flat&logo=puppeteer&logoColor=white)

A powerful, automated data extraction tool built with **NestJS** and **Puppeteer**. It allows you to easily collect business leads directly from Google Maps searches and exports the results into neatly formatted CSV files.

## Key Features

- **Automated Scraping:** Scrapes business listings directly from Google Maps search results.
- **Deep Extraction:** Pulls maximum available public data (Name, Category, Address, Phone, Website, Rating, Reviews Count).
- **Website Filtering:** Optional mode to *only* extract businesses that do not have a website (great for website-building leads).
- **Robust Deduplication:** Automatically ensures businesses are not repeated in your dataset.
- **Auto-Pagination:** Handles Google Maps lazy-loading, scroll freezes, and slow UI updates easily.
- **CSV Exporting:** Generates one CSV file per search query, neatly formatted and properly escaped.
- **No API Keys Required:** Uses a real browser instance to scrape publicly accessible data.

## Extracted Data Points

The final CSV file contains the following structured columns:
- `City`
- `Name`
- `Category`
- `Website`
- `Phone`
- `Address`
- `Rating`
- `Reviews`
- `Google Maps URL`

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- **Google Chrome** installed on your system (the script is configured to use the local Chrome binary by default).

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/maps-leads-scraper.git
   cd maps-leads-scraper
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Configuration

Before running the scraper, you can configure your search parameters in `src/main.ts`. Open the file and locate the following variables:

```typescript
const COUNTRY = "Egypt";
const CATEGORY = "Barber Shop";
const CITIES = ["Cairo"];
const LIMIT_PER_CITY = 5;       // Number of leads to extract per city
const NO_WEBSITE_ONLY = true;   // Set to true to ONLY scrape locations WITHOUT a website
```

*Note: Depending on your exact operating system and Chrome installation path, you might need to adjust the `executablePath` in `src/maps/maps.service.ts`.*

### Running the Scraper

To run the application:

```bash
npm run start
```
*For development with auto-reloading:*
```bash
npm run start:dev
```

Watch the terminal for progress. Once completed, your leads will be stored in the `/output` folder as a `.csv` file.

## Disclaimer

This tool is created for educational and personal use. Web scraping Google Maps might violate their Terms of Service. It's your responsibility to review and respect Google's policies and ensure compliance with local laws (such as GDPR or CCPA) regarding data collection and privacy. The developer assumes no liability for the usage of this tool.

---

**Developed by Yassin**