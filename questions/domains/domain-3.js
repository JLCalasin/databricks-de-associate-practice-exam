// Domain 3: Data Transformation and Modeling
// Question text and choices only. Answer keys remain in ../../answers/answer-key.js.
const DOMAIN_3_QUESTIONS = [
  {
    "id": "D3-001",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "A gold dataset joins and aggregates silver tables whose rows can be updated. Dashboards need precomputed, correct results. Which object fits?",
    "choices": {
      "A": "Append-only streaming table",
      "B": "Materialized view",
      "C": "Temporary DataFrame",
      "D": "External volume"
    }
  },
  {
    "id": "D3-002",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "Which code keeps one row for each `order_id`, with no preference about which row survives?",
    "choices": {
      "A": "`df.distinct(\"order_id\")`",
      "B": "`df.groupBy(\"order_id\")`",
      "C": "`df.dropna(subset=[\"order_id\"])`",
      "D": "`df.dropDuplicates([\"order_id\"])`"
    }
  },
  {
    "id": "D3-003",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "Which code calculates total `amount` per `region`?",
    "choices": {
      "A": "`df.orderBy(\"region\").sum(\"total\")`",
      "B": "`df.agg(\"region\").groupBy(sum(\"amount\"))`",
      "C": "`df.groupBy(\"region\").agg(sum(\"amount\").alias(\"total\"))`",
      "D": "`df.select(\"region\", count(\"amount\").alias(\"total\"))`"
    }
  },
  {
    "id": "D3-004",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "A planning table needs every combination of 50 stores and 365 dates. Which join produces it?",
    "choices": {
      "A": "Left anti join",
      "B": "Inner join on `store_id`",
      "C": "Left join on `date`",
      "D": "Cross join"
    }
  },
  {
    "id": "D3-005",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "Which code removes rows where `order_id` is null?",
    "choices": {
      "A": "`df.drop(\"order_id\")`",
      "B": "`df.fillna(0, subset=[\"order_id\"])`",
      "C": "`df.dropna(subset=[\"order_id\"])`",
      "D": "`df.dropDuplicates([\"order_id\"])`"
    }
  },
  {
    "id": "D3-006",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "A rarely used report needs current logic over a table, with no stored copy of results. What should you create?",
    "choices": {
      "A": "Streaming table",
      "B": "Standard view",
      "C": "Materialized view",
      "D": "Cloned table"
    }
  },
  {
    "id": "D3-007",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "After `df1.union(df2)`, values appear under the wrong columns. The column names match but their order differs. What fixes it?",
    "choices": {
      "A": "Increase shuffle partitions",
      "B": "Call `dropDuplicates` first",
      "C": "Broadcast `df2`",
      "D": "Use `unionByName`"
    }
  },
  {
    "id": "D3-008",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "In a pipeline, which constraint removes rows with a null `id`?",
    "choices": {
      "A": "`CONSTRAINT valid_id EXPECT (id IS NOT NULL)`",
      "B": "`CONSTRAINT valid_id CHECK (id IS NULL) ON ERROR SKIP`",
      "C": "`CONSTRAINT valid_id EXPECT (id IS NOT NULL) ON VIOLATION DROP ROW`",
      "D": "`CONSTRAINT valid_id EXPECT (id IS NOT NULL) ON VIOLATION FAIL UPDATE`"
    }
  },
  {
    "id": "D3-009",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "A change feed holds several versions of each customer. Only the latest by `updated_at` should remain. Which approach is reliable?",
    "choices": {
      "A": "Group by `customer_id` and take `max` of every column separately",
      "B": "Number rows per customer by `updated_at` descending and keep number 1",
      "C": "Call `distinct()` on the feed and then filter to the maximum `updated_at`",
      "D": "Call `dropDuplicates` on `customer_id` after a global sort by `updated_at`"
    }
  },
  {
    "id": "D3-010",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "A shuffle stage has a few very large partitions and heavy spill. Which tuning step is sensible, followed by re-measurement?",
    "choices": {
      "A": "Add `coalesce(1)` so one task can use all the available memory",
      "B": "Collect the shuffled data to the driver and aggregate it there",
      "C": "Increase shuffle partitions, or let them be set automatically",
      "D": "Reduce shuffle partitions so that each task handles more data"
    }
  },
  {
    "id": "D3-011",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "For an append-only source, how does a streaming table process records?",
    "choices": {
      "A": "Records are processed only when queried",
      "B": "Each record is processed once",
      "C": "Only the newest record is retained",
      "D": "Every record is recomputed on each refresh"
    }
  },
  {
    "id": "D3-012",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "`stores` is small and `sales` is very large. Which code hints a broadcast join?",
    "choices": {
      "A": "`broadcast(sales).join(stores, \"store_id\")`",
      "B": "`sales.crossJoin(stores).broadcast()`",
      "C": "`sales.join(broadcast(stores), \"store_id\")`",
      "D": "`sales.join(stores.repartition(1000), \"store_id\")`"
    }
  },
  {
    "id": "D3-013",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "Which PySpark code converts column `amount` to a double?",
    "choices": {
      "A": "`df.cast(\"amount\", \"double\")`",
      "B": "`df.select(\"amount\").astype(double)`",
      "C": "`df.withColumn(\"amount\", col(\"amount\").cast(\"double\"))`",
      "D": "`df.withColumnRenamed(\"amount\", \"double\")`"
    }
  },
  {
    "id": "D3-014",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "Which code replaces null values in `country` with `unknown`?",
    "choices": {
      "A": "`df.dropna({\"country\": \"unknown\"})`",
      "B": "`df.fillna({\"country\": \"unknown\"})`",
      "C": "`df.withColumnRenamed(\"country\", \"unknown\")`",
      "D": "`df.filter(col(\"country\") == \"unknown\")`"
    }
  },
  {
    "id": "D3-015",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "What best describes a standard view?",
    "choices": {
      "A": "A saved query that is evaluated when it is read",
      "B": "An append-only table that is populated incrementally by a stream",
      "C": "A physical copy of the data taken when the view was created",
      "D": "A stored result set that is refreshed on a defined schedule"
    }
  },
  {
    "id": "D3-016",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "Which code keeps every order, adding customer details where they exist?",
    "choices": {
      "A": "`orders.join(customers, on=\"customer_id\", how=\"left\")`",
      "B": "`customers.join(orders, on=\"customer_id\", how=\"left\")`",
      "C": "`orders.union(customers)`",
      "D": "`orders.join(customers, on=\"customer_id\", how=\"inner\")`"
    }
  },
  {
    "id": "D3-017",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "A tiny dataset is shuffled into 200 mostly empty partitions on classic compute. What is a sensible change?",
    "choices": {
      "A": "Raise the shuffle partition count so each task does even less work",
      "B": "Disable adaptive query execution and keep the setting at 200",
      "C": "Lower the shuffle partition count or set it to `auto`",
      "D": "Repartition by a unique ID into several thousand partitions"
    }
  },
  {
    "id": "D3-018",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "Two DataFrames have the same column names in a different order. Which code appends them correctly?",
    "choices": {
      "A": "`df1.crossJoin(df2)`",
      "B": "`df1.unionByName(df2)`",
      "C": "`df1.join(df2)`",
      "D": "`df1.union(df2)`"
    }
  },
  {
    "id": "D3-019",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "You need a quick profile showing count, mean, standard deviation, minimum, quartiles, and maximum. What should you call?",
    "choices": {
      "A": "`df.summary()`",
      "B": "`df.columns`",
      "C": "`df.explain()`",
      "D": "`df.printSchema()`"
    }
  },
  {
    "id": "D3-020",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "The team wants to keep invalid rows for now but track how many violate a rule. What should they use?",
    "choices": {
      "A": "A fail expectation",
      "B": "A warn expectation, the default action",
      "C": "A drop expectation",
      "D": "A row filter policy"
    }
  },
  {
    "id": "D3-021",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "Which statement defines a materialized view of daily sales?",
    "choices": {
      "A": "`CREATE VIEW MATERIALIZE daily FROM SELECT day, SUM(amount) FROM sales`",
      "B": "`MATERIALIZE sales INTO VIEW daily GROUP BY day`",
      "C": "`CREATE MATERIALIZED VIEW daily AS SELECT day, SUM(amount) AS total FROM sales GROUP BY day`",
      "D": "`CREATE CACHED TABLE daily WITH SELECT day, SUM(amount) FROM sales`"
    }
  },
  {
    "id": "D3-022",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "Raw click events are appended continuously and must be processed incrementally. Which dataset type fits best?",
    "choices": {
      "A": "Temporary view",
      "B": "Standard view",
      "C": "Materialized view rebuilt by hand",
      "D": "Streaming table"
    }
  },
  {
    "id": "D3-023",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "A pipeline must stop the update if any payment has a negative amount. Which expectation behaviour is needed?",
    "choices": {
      "A": "Warn only",
      "B": "Rescue the column",
      "C": "Drop the row",
      "D": "Fail the update"
    }
  },
  {
    "id": "D3-024",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "A 15 MB dimension table is joined to a 2 TB fact table, and the plan uses a sort merge join with a large shuffle. What should you try?",
    "choices": {
      "A": "Broadcast the dimension table and compare run times",
      "B": "Increase shuffle partitions until the sort merge join disappears",
      "C": "Broadcast the fact table so the dimension table is not shuffled",
      "D": "Apply `coalesce(1)` to the dimension table before the join"
    }
  },
  {
    "id": "D3-025",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "A fact table unexpectedly gains rows after joining to a product table. What should you check first?",
    "choices": {
      "A": "Whether the join should have been written as a left join",
      "B": "Whether the product table has duplicate join keys",
      "C": "Whether the product table was broadcast to the executors",
      "D": "Whether the fact table has null values in its measure columns"
    }
  },
  {
    "id": "D3-026",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "In a medallion architecture, what is the main role of the silver layer?",
    "choices": {
      "A": "Holding only final dashboard images",
      "B": "Holding job schedules and alerts",
      "C": "Holding cleaned and conformed data",
      "D": "Holding raw data exactly as received"
    }
  },
  {
    "id": "D3-027",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "Why can a broadcast join be faster than a shuffle-based join?",
    "choices": {
      "A": "The large side is copied to each executor, so the small side stays put",
      "B": "The small side is copied to executors, avoiding a shuffle of the large side",
      "C": "The driver performs the entire join, so executors exchange nothing",
      "D": "Both sides are sorted on the join key before any data is moved"
    }
  },
  {
    "id": "D3-028",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "Which code performs an inner join on both `store_id` and `sale_date`?",
    "choices": {
      "A": "`a.unionByName(b, on=[\"store_id\", \"sale_date\"])`",
      "B": "`a.join(b, on=\"store_id, sale_date\", how=\"inner\")`",
      "C": "`a.join(b, how=[\"store_id\", \"sale_date\"])`",
      "D": "`a.join(b, on=[\"store_id\", \"sale_date\"], how=\"inner\")`"
    }
  },
  {
    "id": "D3-029",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "Column `items` is an array. Which code produces one row per element?",
    "choices": {
      "A": "`df.select(\"order_id\", collect_list(\"items\").alias(\"item\"))`",
      "B": "`df.select(\"order_id\", size(\"items\").alias(\"item\"))`",
      "C": "`df.select(\"order_id\", explode(\"items\").alias(\"item\"))`",
      "D": "`df.select(\"order_id\", array(\"items\").alias(\"item\"))`"
    }
  },
  {
    "id": "D3-030",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "What is the trade-off of `approx_count_distinct` compared with an exact distinct count?",
    "choices": {
      "A": "It is exact and faster, but it needs far more executor memory",
      "B": "It is more precise, but it runs on the driver and is much slower",
      "C": "It returns exact results, but only after caching the whole input",
      "D": "It is usually faster on large data but returns an estimate"
    }
  },
  {
    "id": "D3-031",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "Which code renames column `cust` to `customer_id`?",
    "choices": {
      "A": "`df.withColumnRenamed(\"cust\", \"customer_id\")`",
      "B": "`df.renameColumn(\"customer_id\", \"cust\")`",
      "C": "`df.alias(\"cust\", \"customer_id\")`",
      "D": "`df.withColumn(\"cust\", \"customer_id\")`"
    }
  },
  {
    "id": "D3-032",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "What best describes a materialized view in Unity Catalog?",
    "choices": {
      "A": "A temporary result that is visible only to the session that made it",
      "B": "A one-time copy of a table that never changes after it is created",
      "C": "A saved query that stores no results and recomputes on each read",
      "D": "An object that stores query results and updates them on refresh"
    }
  },
  {
    "id": "D3-033",
    "domain": 3,
    "domainTitle": "Data Transformation and Modeling",
    "weight": "22%",
    "question": "Executors run out of memory after someone adds a broadcast hint to a very large table. What is the best fix?",
    "choices": {
      "A": "Cache the large table first and keep the broadcast hint",
      "B": "Add the same hint to the other table so both are broadcast",
      "C": "Reduce shuffle partitions so the broadcast uses less memory",
      "D": "Remove the hint so the large table is not broadcast"
    }
  }
];
