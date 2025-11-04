import { Client } from "@elastic/elasticsearch";

const esClient = new Client({
  node: "http://localhost:9200", // Adjust if Elasticsearch is hosted elsewhere
});

export default esClient;
