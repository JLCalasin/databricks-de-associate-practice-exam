// Domain 2: Data Ingestion and Loading
// Question text and choices only. Answer keys remain in ../../answers/answer-key.js.
const DOMAIN_2_QUESTIONS = [
  {
    "id": "D2-001",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Which snippet starts an Auto Loader read of JSON files?",
    "choices": {
      "A": "`spark.readStream.format(\"autoloader\").option(\"format\", \"json\")`",
      "B": "`spark.readStream.format(\"cloudFiles\").option(\"cloudFiles.format\", \"json\")`",
      "C": "`spark.readStream.format(\"json\").option(\"cloudFiles\", \"true\")`",
      "D": "`spark.read.format(\"copyInto\").option(\"cloudFiles.format\", \"json\")`"
    }
  },
  {
    "id": "D2-002",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "What does it mean that `COPY INTO` is idempotent?",
    "choices": {
      "A": "The command can be run only once for each target table",
      "B": "Files that were already loaded are skipped when it runs again",
      "C": "Each run truncates the target table and reloads every file",
      "D": "Duplicate rows are removed from the target table after loading"
    }
  },
  {
    "id": "D2-003",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Which clause makes `COPY INTO` load files again even though they were loaded before?",
    "choices": {
      "A": "`COPY_OPTIONS ('force' = 'true')`",
      "B": "`COPY_OPTIONS ('mergeSchema' = 'true')`",
      "C": "`VALIDATE 10 ROWS`",
      "D": "`FORMAT_OPTIONS ('reload' = 'true')`"
    }
  },
  {
    "id": "D2-004",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "An Auto Loader stream in `addNewColumns` mode fails when a new column appears. What should happen next?",
    "choices": {
      "A": "Drop the target table and recreate it with the new column by hand",
      "B": "Delete the checkpoint and reprocess every file from the beginning",
      "C": "Switch to `COPY INTO` because Auto Loader cannot add columns",
      "D": "Restart the stream so it continues with the evolved schema"
    }
  },
  {
    "id": "D2-005",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Which query reads JSON files from a volume directly in SQL?",
    "choices": {
      "A": "`SELECT * FROM cloudFiles('/Volumes/c/s/v') AS JSON`",
      "B": "`SELECT * FROM load_json('/Volumes/c/s/v')`",
      "C": "`SELECT * FROM read_files('/Volumes/c/s/v', format => 'json')`",
      "D": "`READ '/Volumes/c/s/v' FILEFORMAT = JSON`"
    }
  },
  {
    "id": "D2-006",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Ingestion must keep running with a fixed set of columns while retaining unexpected fields for review. Which mode fits?",
    "choices": {
      "A": "`rescue`",
      "B": "`failOnNewColumns`",
      "C": "`addNewColumnsWithTypeWidening`",
      "D": "`addNewColumns`"
    }
  },
  {
    "id": "D2-007",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "A strict data contract requires ingestion to stop whenever a new column appears, without evolving the schema. Which mode fits?",
    "choices": {
      "A": "`addNewColumns`",
      "B": "`addNewColumnsWithTypeWidening`",
      "C": "`rescue`",
      "D": "`failOnNewColumns`"
    }
  },
  {
    "id": "D2-008",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "How does a Lakeflow Connect query-based connector find new or updated rows?",
    "choices": {
      "A": "By comparing a full copy of the table on every run",
      "B": "By reading the database's binary log through a gateway",
      "C": "By listing files in a cloud storage folder",
      "D": "By using a cursor column such as an increasing timestamp"
    }
  },
  {
    "id": "D2-009",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "A SQL analyst needs a simple, repeatable daily load of a few thousand new files into a Delta table using SQL. What should they use?",
    "choices": {
      "A": "`COPY INTO`",
      "B": "`INSERT OVERWRITE` of the whole folder",
      "C": "A broadcast join",
      "D": "A query-based database connector"
    }
  },
  {
    "id": "D2-010",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Which writer setting makes an Auto Loader stream process all files available at start and then stop?",
    "choices": {
      "A": "`.trigger(availableNow=True)`",
      "B": "`.option(\"cloudFiles.stopNow\", \"true\")`",
      "C": "`.trigger(processingTime=\"0 seconds\")`",
      "D": "`.outputMode(\"complete\")`"
    }
  },
  {
    "id": "D2-011",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "JSON events have deeply nested and unpredictable structures. You want to load them without fixing a rigid schema. What is a good approach?",
    "choices": {
      "A": "Define every possible field as a separate required column",
      "B": "Reject any record containing nested objects",
      "C": "Convert the files to fixed-width text",
      "D": "Ingest each record into a `VARIANT` column"
    }
  },
  {
    "id": "D2-012",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "What lets an Auto Loader stream remember which files it has processed after a restart?",
    "choices": {
      "A": "The state stored in its checkpoint location",
      "B": "The modification times kept in the notebook's revision history",
      "C": "The row count and schema recorded in the target table",
      "D": "A list of file names held only in the driver's memory"
    }
  },
  {
    "id": "D2-013",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "How do Lakeflow Connect standard connectors differ from managed connectors?",
    "choices": {
      "A": "They remove the need for Unity Catalog destinations",
      "B": "They are limited to software-as-a-service sources",
      "C": "They can load only local files uploaded through the browser",
      "D": "They offer more control to customize the ingestion pipeline"
    }
  },
  {
    "id": "D2-014",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "A database has no change data capture available, but each table has a reliable `updated_at` column. Which connector type suits it?",
    "choices": {
      "A": "A managed file connector",
      "B": "A CDC connector reading the binary log",
      "C": "A query-based connector",
      "D": "A streaming message bus connector"
    }
  },
  {
    "id": "D2-015",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Events in Apache Kafka must flow continuously into streaming tables with a declarative, managed setup. What fits best?",
    "choices": {
      "A": "A Lakeflow Connect managed streaming connector",
      "B": "A Lakeflow Connect query-based connector with a cursor column",
      "C": "`COPY INTO` run on a schedule with the Kafka brokers as the path",
      "D": "Auto Loader reading the Kafka topics with the `cloudFiles` source"
    }
  },
  {
    "id": "D2-016",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "When no schema is supplied, what is Auto Loader's default `cloudFiles.schemaEvolutionMode`?",
    "choices": {
      "A": "`addNewColumns`",
      "B": "`rescue`",
      "C": "`failOnNewColumns`",
      "D": "`none`"
    }
  },
  {
    "id": "D2-017",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Files can be processed a few hours late and compute cost must be low. How should Auto Loader run?",
    "choices": {
      "A": "Manually from a notebook whenever someone remembers",
      "B": "As a scheduled job using the AvailableNow trigger",
      "C": "Continuously on an always-on all-purpose cluster",
      "D": "Inside a column mask function"
    }
  },
  {
    "id": "D2-018",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "What is the purpose of the rescued data column in Auto Loader?",
    "choices": {
      "A": "To list the names of files skipped because they were already loaded",
      "B": "To keep data that does not match the expected schema",
      "C": "To hold rows that were later deleted from the target table",
      "D": "To keep an untouched backup copy of each source file"
    }
  },
  {
    "id": "D2-019",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "A file loaded by `COPY INTO` is later changed in place under the same name. A second run with default options does not load it. Why?",
    "choices": {
      "A": "The target table became read-only",
      "B": "`COPY INTO` can load only Parquet after the first run",
      "C": "The command runs only once per day",
      "D": "Files already loaded are skipped even if they were modified"
    }
  },
  {
    "id": "D2-020",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Which set of JDBC options splits a table read into parallel queries over a numeric column?",
    "choices": {
      "A": "`clusterBy`, `startOffset`, `endOffset`, `parallelism`",
      "B": "`partitionColumn`, `lowerBound`, `upperBound`, `numPartitions`",
      "C": "`splitColumn`, `minValue`, `maxValue`, `numWorkers`",
      "D": "`repartition`, `from`, `to`, `shufflePartitions`"
    }
  },
  {
    "id": "D2-021",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "PDF documents arriving in cloud storage must be ingested for later processing. Which Auto Loader file format is appropriate?",
    "choices": {
      "A": "`binaryFile`",
      "B": "`avro`",
      "C": "`csv`",
      "D": "`parquet`"
    }
  },
  {
    "id": "D2-022",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Ongoing inserts, updates, and deletes from SQL Server must be applied to Delta tables with a fully managed service. What fits best?",
    "choices": {
      "A": "Daily full export to local files and upload",
      "B": "Auto Loader reading the database server's memory",
      "C": "A Lakeflow Connect database connector using CDC",
      "D": "A standard view over a CSV file"
    }
  },
  {
    "id": "D2-023",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Which statement loads CSV files with a header row into a table?",
    "choices": {
      "A": "`LOAD INTO t FROM '/Volumes/c/s/v' AS CSV OPTIONS (header)`",
      "B": "`COPY t INTO '/Volumes/c/s/v' FILE_TYPE = CSV WITH HEADER`",
      "C": "`COPY INTO t FROM '/Volumes/c/s/v' FILEFORMAT = CSV FORMAT_OPTIONS ('header' = 'true')`",
      "D": "`COPY INTO '/Volumes/c/s/v' FROM t FORMAT = CSV HEADER = TRUE`"
    }
  },
  {
    "id": "D2-024",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "A team must incrementally ingest Salesforce data with minimal custom code and Unity Catalog governance. What is the best choice?",
    "choices": {
      "A": "A Lakeflow Connect managed SaaS connector",
      "B": "`COPY INTO` using a JDBC URL",
      "C": "Auto Loader pointed at the Salesforce login page",
      "D": "A scheduled manual CSV upload"
    }
  },
  {
    "id": "D2-025",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Millions of files arrive continuously in cloud storage and their schema changes over time. Which method fits best?",
    "choices": {
      "A": "Auto Loader",
      "B": "Manual file upload in the UI",
      "C": "A one-time `CREATE TABLE AS SELECT`",
      "D": "A JDBC read from a notebook"
    }
  },
  {
    "id": "D2-026",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Two separate Auto Loader streams load different folders into different tables. How should their checkpoints be configured?",
    "choices": {
      "A": "Share one checkpoint to save storage",
      "B": "Give each stream its own checkpoint location",
      "C": "Store both checkpoints in the source folder and reuse them",
      "D": "Omit the checkpoint on the second stream"
    }
  },
  {
    "id": "D2-027",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Auto Loader should infer most columns but treat `amount` as `DECIMAL(10,2)`. Which option helps?",
    "choices": {
      "A": "`.option(\"rescuedDataColumn\", \"amount DECIMAL(10,2)\")`",
      "B": "`.option(\"cloudFiles.schemaHints\", \"amount DECIMAL(10,2)\")`",
      "C": "`.option(\"cloudFiles.schemaLocation\", \"amount DECIMAL(10,2)\")`",
      "D": "`.option(\"cloudFiles.schemaEvolutionMode\", \"amount\")`"
    }
  },
  {
    "id": "D2-028",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Which extra components does a Lakeflow Connect database connector that uses change data capture need, compared with a SaaS connector?",
    "choices": {
      "A": "A Kafka cluster and a schema registry",
      "B": "A Git folder and a bundle",
      "C": "An ingestion gateway and staging storage",
      "D": "A SQL warehouse and a dashboard"
    }
  },
  {
    "id": "D2-029",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "A source offers only a REST API and has no suitable connector. The pull must run every hour. What is a reasonable design?",
    "choices": {
      "A": "Create a streaming table that reads the endpoint using the `cloudFiles` source",
      "B": "Use `COPY INTO` with the REST endpoint address given as the source file path",
      "C": "A notebook calls the API and writes to a table, scheduled by Lakeflow Jobs",
      "D": "Point Auto Loader at the REST endpoint so it can poll for new responses"
    }
  },
  {
    "id": "D2-030",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Which clause lets `COPY INTO` evolve the target table schema when files contain new columns?",
    "choices": {
      "A": "`COPY_OPTIONS ('force' = 'true')`",
      "B": "`VALIDATE ALL`",
      "C": "`COPY_OPTIONS ('mergeSchema' = 'true')`",
      "D": "`FORMAT_OPTIONS ('header' = 'true')`"
    }
  },
  {
    "id": "D2-031",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "Column `payload` holds JSON. Which expression returns the nested customer ID as an integer?",
    "choices": {
      "A": "`payload->customer->id AS INT`",
      "B": "`payload[[customer.id]]::INT`",
      "C": "`payload.customer:id(INT)`",
      "D": "`payload:customer.id::INT`"
    }
  },
  {
    "id": "D2-032",
    "domain": 2,
    "domainTitle": "Data Ingestion and Loading",
    "weight": "21%",
    "question": "A user needs to load one small CSV file from a laptop into a new table, once. What is the simplest approach?",
    "choices": {
      "A": "Use the file upload option in the workspace UI",
      "B": "Configure Auto Loader to watch a folder on the laptop's disk",
      "C": "Use `COPY INTO` with the laptop's local file path as the source",
      "D": "Set up a CDC ingestion gateway that connects to the laptop"
    }
  }
];
