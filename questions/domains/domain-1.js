// Domain 1: Databricks Intelligence Platform
// Question text and choices only. Answer keys remain in ../../answers/answer-key.js.
const DOMAIN_1_QUESTIONS = [
  {
    "id": "D1-001",
    "domain": 1,
    "domainTitle": "Databricks Intelligence Platform",
    "weight": "6%",
    "question": "An analyst must keep using R and Spark RDD APIs in an interactive notebook. Which compute should be chosen?",
    "choices": {
      "A": "A pro SQL warehouse",
      "B": "A serverless SQL warehouse",
      "C": "Classic all-purpose compute",
      "D": "Serverless compute for notebooks"
    }
  },
  {
    "id": "D1-002",
    "domain": 1,
    "domainTitle": "Databricks Intelligence Platform",
    "weight": "6%",
    "question": "Many BI users run SQL with sharply changing demand and expect quick startup. Which option fits best?",
    "choices": {
      "A": "Serverless SQL warehouse",
      "B": "Classic SQL warehouse",
      "C": "Single-node all-purpose compute",
      "D": "Classic jobs compute"
    }
  },
  {
    "id": "D1-003",
    "domain": 1,
    "domainTitle": "Databricks Intelligence Platform",
    "weight": "6%",
    "question": "Which query reads the table `orders` in schema `retail` of catalog `prod`?",
    "choices": {
      "A": "`SELECT * FROM orders.retail.prod`",
      "B": "`SELECT * FROM prod.retail.orders`",
      "C": "`SELECT * FROM retail.prod.orders`",
      "D": "`SELECT * FROM prod:retail:orders`"
    }
  },
  {
    "id": "D1-004",
    "domain": 1,
    "domainTitle": "Databricks Intelligence Platform",
    "weight": "6%",
    "question": "What does Delta Lake add on top of data files in cloud object storage?",
    "choices": {
      "A": "A transaction log that enables ACID transactions and table history",
      "B": "A scheduler that runs notebooks when new files arrive",
      "C": "A dedicated database server that holds a second copy of every row",
      "D": "A network layer that encrypts traffic between workspaces"
    }
  },
  {
    "id": "D1-005",
    "domain": 1,
    "domainTitle": "Databricks Intelligence Platform",
    "weight": "6%",
    "question": "In the Databricks architecture, which part hosts the backend services that Databricks manages, such as the web application?",
    "choices": {
      "A": "Cloud object storage",
      "B": "Spark executor",
      "C": "Control plane",
      "D": "Classic compute plane"
    }
  },
  {
    "id": "D1-006",
    "domain": 1,
    "domainTitle": "Databricks Intelligence Platform",
    "weight": "6%",
    "question": "Which component provides centralized access control, auditing, lineage, and data discovery across Databricks workspaces?",
    "choices": {
      "A": "Photon",
      "B": "Delta Lake",
      "C": "Unity Catalog",
      "D": "Lakeflow Jobs"
    }
  },
  {
    "id": "D1-007",
    "domain": 1,
    "domainTitle": "Databricks Intelligence Platform",
    "weight": "6%",
    "question": "Which query returns a Delta table as it was at version 3?",
    "choices": {
      "A": "`SELECT * FROM sales HISTORY 3`",
      "B": "`SELECT * FROM sales ROLLBACK TO 3`",
      "C": "`DESCRIBE HISTORY sales LIMIT 3`",
      "D": "`SELECT * FROM sales VERSION AS OF 3`"
    }
  },
  {
    "id": "D1-008",
    "domain": 1,
    "domainTitle": "Databricks Intelligence Platform",
    "weight": "6%",
    "question": "A nightly ETL job has no special library or language needs. The team wants fast startup and no cluster configuration. Which compute fits best?",
    "choices": {
      "A": "Serverless compute for jobs",
      "B": "A single-node all-purpose cluster started by hand",
      "C": "A classic all-purpose cluster that stays on",
      "D": "A classic SQL warehouse"
    }
  },
  {
    "id": "D1-009",
    "domain": 1,
    "domainTitle": "Databricks Intelligence Platform",
    "weight": "6%",
    "question": "A scheduled production workload must stay on classic compute but currently uses an all-purpose cluster, and costs are high. What should you do?",
    "choices": {
      "A": "Keep the all-purpose cluster and disable auto-termination",
      "B": "Run it on jobs compute that ends when the run finishes",
      "C": "Move the job to a larger all-purpose cluster",
      "D": "Run it from a notebook attached to a shared cluster"
    }
  }
];
