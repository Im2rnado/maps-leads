import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { MapsService } from "./maps/maps.service";
import { CsvMapsService } from "./csv-maps/csv-maps.service";
import { Logger } from "@nestjs/common";

async function bootstrap() {
  const logger = new Logger("GlobalScraper");
  const app = await NestFactory.createApplicationContext(AppModule);

  const mapsService = app.get(MapsService);
  const csvService = app.get(CsvMapsService);

  const COUNTRY = "Egypt";
  const CATEGORY = "Pilates Studio";
  const CITIES = ["Cairo"];
  const LIMIT_PER_CITY = 5;
  const NO_WEBSITE_ONLY = true; // Set to true to ONLY scrape locations WITHOUT a website

  const sessionFileName = `Leads_${COUNTRY}_${CATEGORY}`.replace(/\s/g, "_");

  for (const city of CITIES) {
    const query = `${CATEGORY} in ${city}, ${COUNTRY}`;
    logger.log(`Starting search: ${query}`);

    try {
      const results = await mapsService.getPlaces(query, city, LIMIT_PER_CITY, NO_WEBSITE_ONLY);

      if (results.length > 0) {
        csvService.savePlaces(results, sessionFileName);
        logger.log(`${city} completed with ${results.length} results.`);
      }
    } catch (err) {
      logger.error(`Error in ${city}: ${err instanceof Error ? err.message : err}`);
    }

    await new Promise((r) => setTimeout(r, Math.random() * 3000 + 2000));
  }

  logger.log("Finished. Check the /output folder.");
  await app.close();
}
void bootstrap();
