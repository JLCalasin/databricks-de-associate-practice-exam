// Domain 6: Troubleshooting, Monitoring, and Optimization
// Question text and choices only. Answer keys remain in ../../answers/answer-key.js.
const DOMAIN_6_QUESTIONS = [
  {
    "id": "D6-001",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "Classic compute fails to start after a cluster-scoped init script was changed. What should you inspect?",
    "choices": {
      "A": "The clustering keys of the tables the notebook reads",
      "B": "The Spark UI stage metrics for skew in the last successful job",
      "C": "The init script and its logs for a failing command",
      "D": "The job's retry policy and maximum concurrent runs"
    }
  },
  {
    "id": "D6-002",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "Notebooks sharing compute need different versions of a Python package and conflict. Which practice helps?",
    "choices": {
      "A": "Install notebook-scoped libraries with `%pip`",
      "B": "Increase shuffle partitions",
      "C": "Add the package name to a table property",
      "D": "Install both versions as compute-wide libraries"
    }
  },
  {
    "id": "D6-003",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "Which statement creates a table with liquid clustering on `customer_id`?",
    "choices": {
      "A": "`CREATE TABLE t (customer_id INT, d DATE) PARTITIONED BY (customer_id)`",
      "B": "`CREATE TABLE t (customer_id INT, d DATE) ZORDER BY (customer_id)`",
      "C": "`CREATE TABLE t (customer_id INT, d DATE) CLUSTER BY (customer_id)`",
      "D": "`CREATE CLUSTERED INDEX ON t (customer_id)`"
    }
  },
  {
    "id": "D6-004",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "The driver runs out of memory after code calls `collect()` on a very large DataFrame. What is the best fix?",
    "choices": {
      "A": "Add worker nodes and keep the call to `collect()`",
      "B": "Cache the DataFrame on the executors, then call `collect()`",
      "C": "Increase shuffle partitions so `collect()` returns less data",
      "D": "Avoid collecting it; process in Spark and write the result to a table"
    }
  },
  {
    "id": "D6-005",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "What does liquid clustering replace as a data layout technique?",
    "choices": {
      "A": "Unity Catalog privileges",
      "B": "Structured Streaming checkpoints",
      "C": "Table partitioning and `ZORDER`",
      "D": "The Delta transaction log"
    }
  },
  {
    "id": "D6-006",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "What is data skew?",
    "choices": {
      "A": "Executor memory running short so data is written to disk",
      "B": "Too many small files that make every task equally slow",
      "C": "Uneven data distribution that makes some tasks run far longer than others",
      "D": "A table schema that differs between the source and the target"
    }
  },
  {
    "id": "D6-007",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "In one Spark stage, the maximum task duration is many times the 75th percentile. What is the likely problem?",
    "choices": {
      "A": "A missing Git commit",
      "B": "A permission error",
      "C": "Data skew",
      "D": "Too few columns"
    }
  },
  {
    "id": "D6-008",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "A long stage has only one task while other cores sit idle. Which cause should you check?",
    "choices": {
      "A": "Use of `coalesce(1)` or a window without `PARTITION BY`",
      "B": "Adaptive query execution splitting a skewed partition",
      "C": "A shuffle partition count that has been set far too high",
      "D": "A broadcast join between two small tables"
    }
  },
  {
    "id": "D6-009",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "A nightly job has slowly become twice as long over several weeks. Where should you look first to find when it changed?",
    "choices": {
      "A": "The Git history of the main branch, comparing commit sizes",
      "B": "The compute configuration page, comparing node types",
      "C": "The table history of the largest target, comparing row counts only",
      "D": "The job's run history, comparing durations with the earlier baseline"
    }
  },
  {
    "id": "D6-010",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "Which statement lets Databricks choose clustering columns for an existing managed table?",
    "choices": {
      "A": "`ALTER TABLE t PARTITION BY AUTO`",
      "B": "`OPTIMIZE t ZORDER BY AUTO`",
      "C": "`ALTER TABLE t CLUSTER BY AUTO`",
      "D": "`ANALYZE TABLE t CHOOSE CLUSTER`"
    }
  },
  {
    "id": "D6-011",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "What is spill in Spark?",
    "choices": {
      "A": "Old data files left in storage until `VACUUM` removes them",
      "B": "Data written from memory to disk because execution memory runs short",
      "C": "Data sent between executors when rows are regrouped by key",
      "D": "Rows set aside because they do not match the expected schema"
    }
  },
  {
    "id": "D6-012",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "A stage shows large spill with no major skew. Which change is most likely to help?",
    "choices": {
      "A": "Add `coalesce(1)` so a single task can use all the memory",
      "B": "Provide more memory per core or use more shuffle partitions",
      "C": "Add task retries so that spilled data is processed again",
      "D": "Use fewer shuffle partitions so each task holds more data"
    }
  },
  {
    "id": "D6-013",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "Which maintenance does predictive optimization run on Unity Catalog managed tables?",
    "choices": {
      "A": "`CLONE`, `RESTORE`, and `DROP`",
      "B": "`OPTIMIZE`, `VACUUM`, and `ANALYZE`",
      "C": "`GRANT`, `REVOKE`, and `DENY`",
      "D": "`COPY INTO`, `MERGE`, and `DELETE`"
    }
  },
  {
    "id": "D6-014",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "Query filter columns have changed. The team wants a new data layout without immediately rewriting all existing data. What fits?",
    "choices": {
      "A": "Run `VACUUM` so the files are reorganized by the new columns",
      "B": "Partition the table by the new columns and keep the old clustering keys",
      "C": "Drop the table and reload it using `ZORDER` on the new columns",
      "D": "Change the liquid clustering keys, then run `OPTIMIZE` as data is reclustered"
    }
  },
  {
    "id": "D6-015",
    "domain": 6,
    "domainTitle": "Troubleshooting, Monitoring, and Optimization",
    "weight": "10%",
    "question": "A job run takes 20 minutes, but its code needs about 5. How can you see where the other time went?",
    "choices": {
      "A": "Query the target table's properties for the compute startup time",
      "B": "Open the run duration breakdown, which shows phases such as queued and setup",
      "C": "Read the table history of the target to see each commit's duration",
      "D": "Check the Spark UI stage list, which includes time spent in the queue"
    }
  }
];
