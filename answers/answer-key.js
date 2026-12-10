// Correct answers, explanations, and source references.
// IDs must match the corresponding question IDs in ../questions/question-bank.js.
const ANSWER_KEY = {
  "D1-001": {
    "answer": "C",
    "explanation": "The compute guide points to classic compute for RDD APIs or R.",
    "source": "https://docs.databricks.com/aws/en/compute/choose-compute"
  },
  "D1-002": {
    "answer": "A",
    "explanation": "Serverless warehouses start quickly and support Intelligent Workload Management.",
    "source": "https://docs.databricks.com/aws/en/compute/sql-warehouse/warehouse-types"
  },
  "D1-003": {
    "answer": "B",
    "explanation": "Unity Catalog uses catalog.schema.object.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/"
  },
  "D1-004": {
    "answer": "A",
    "explanation": "Delta Lake uses a transaction log over data files.",
    "source": "https://docs.databricks.com/aws/en/delta/"
  },
  "D1-005": {
    "answer": "C",
    "explanation": "The control plane holds Databricks-managed backend services; compute planes process data.",
    "source": "https://docs.databricks.com/aws/en/getting-started/architecture"
  },
  "D1-006": {
    "answer": "C",
    "explanation": "Unity Catalog is the governance layer.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/"
  },
  "D1-007": {
    "answer": "D",
    "explanation": "Time travel uses VERSION AS OF or TIMESTAMP AS OF. DESCRIBE HISTORY lists operations.",
    "source": "https://docs.databricks.com/aws/en/tables/history"
  },
  "D1-008": {
    "answer": "A",
    "explanation": "Serverless is recommended for most automated workloads.",
    "source": "https://docs.databricks.com/aws/en/compute/choose-compute"
  },
  "D1-009": {
    "answer": "B",
    "explanation": "Jobs compute is billed at a different rate and terminates after the run.",
    "source": "https://docs.databricks.com/aws/en/jobs/run-classic-jobs"
  },
  "D2-001": {
    "answer": "B",
    "explanation": "Auto Loader is the cloudFiles source.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/patterns"
  },
  "D2-002": {
    "answer": "B",
    "explanation": "Re-running does not reload files already processed.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into"
  },
  "D2-003": {
    "answer": "A",
    "explanation": "force disables idempotency and can duplicate data.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into"
  },
  "D2-004": {
    "answer": "D",
    "explanation": "The stream fails once, records the new column, and uses it after restart. Job retries help.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema"
  },
  "D2-005": {
    "answer": "C",
    "explanation": "read_files is a table-valued function.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/functions/read_files"
  },
  "D2-006": {
    "answer": "A",
    "explanation": "rescue does not evolve the schema; new data goes to the rescued data column.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema"
  },
  "D2-007": {
    "answer": "D",
    "explanation": "failOnNewColumns enforces the contract.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema"
  },
  "D2-008": {
    "answer": "D",
    "explanation": "Query-based connectors query the source directly with a cursor column.",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/query-based-overview"
  },
  "D2-009": {
    "answer": "A",
    "explanation": "COPY INTO is an idempotent SQL load.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/copy-into/"
  },
  "D2-010": {
    "answer": "A",
    "explanation": "AvailableNow gives incremental batch processing.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/production"
  },
  "D2-011": {
    "answer": "D",
    "explanation": "VARIANT handles flexible semi-structured data.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/patterns"
  },
  "D2-012": {
    "answer": "A",
    "explanation": "Auto Loader tracks file state in the checkpoint.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/production"
  },
  "D2-013": {
    "answer": "D",
    "explanation": "Standard connectors give higher customization.",
    "source": "https://docs.databricks.com/gcp/en/ingestion/"
  },
  "D2-014": {
    "answer": "C",
    "explanation": "The cursor column identifies changed rows.",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/query-based-overview"
  },
  "D2-015": {
    "answer": "A",
    "explanation": "Managed streaming connectors ingest from message buses.",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/streaming-overview"
  },
  "D2-016": {
    "answer": "A",
    "explanation": "With an explicit schema the default is none.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/options"
  },
  "D2-017": {
    "answer": "B",
    "explanation": "Triggered batch runs avoid paying for idle compute.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/production"
  },
  "D2-018": {
    "answer": "B",
    "explanation": "Mismatched or unexpected data is captured instead of lost.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema"
  },
  "D2-019": {
    "answer": "D",
    "explanation": "Idempotency is based on files already loaded.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into"
  },
  "D2-020": {
    "answer": "B",
    "explanation": "These four options control parallel JDBC reads.",
    "source": "https://docs.databricks.com/data/data-sources/sql-databases.html"
  },
  "D2-021": {
    "answer": "A",
    "explanation": "binaryFile loads file contents and metadata.",
    "source": "https://docs.databricks.com/aws/en/query/formats/binary"
  },
  "D2-022": {
    "answer": "C",
    "explanation": "Managed database connectors apply source changes incrementally.",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/cdc-overview"
  },
  "D2-023": {
    "answer": "C",
    "explanation": "The syntax is COPY INTO table FROM path FILEFORMAT, with FORMAT_OPTIONS.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into"
  },
  "D2-024": {
    "answer": "A",
    "explanation": "Managed connectors handle authentication, incremental reads, and retries.",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/saas-overview"
  },
  "D2-025": {
    "answer": "A",
    "explanation": "Auto Loader processes new files incrementally and handles schema evolution.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/production"
  },
  "D2-026": {
    "answer": "B",
    "explanation": "A checkpoint holds the state of one stream.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/production"
  },
  "D2-027": {
    "answer": "B",
    "explanation": "Schema hints override inference for named columns.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema"
  },
  "D2-028": {
    "answer": "C",
    "explanation": "CDC connectors capture changes through a gateway and stage them.",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/"
  },
  "D2-029": {
    "answer": "C",
    "explanation": "Custom REST ingestion in a notebook can be orchestrated by a job.",
    "source": "https://docs.databricks.com/aws/en/ingestion/overview"
  },
  "D2-030": {
    "answer": "C",
    "explanation": "mergeSchema in COPY_OPTIONS evolves the target.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into"
  },
  "D2-031": {
    "answer": "D",
    "explanation": "Use a colon for the path and :: to cast.",
    "source": "https://docs.databricks.com/en/sql/language-manual/sql-ref-json-path-expression.html"
  },
  "D2-032": {
    "answer": "A",
    "explanation": "File upload suits small one-off local files.",
    "source": "https://docs.databricks.com/aws/en/ingestion/file-upload/upload-data"
  },
  "D3-001": {
    "answer": "B",
    "explanation": "Materialized views reflect the current state of source data on refresh.",
    "source": "https://docs.databricks.com/aws/en/ldp/best-practices/"
  },
  "D3-002": {
    "answer": "D",
    "explanation": "dropDuplicates accepts a subset of columns.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.dropDuplicates.html"
  },
  "D3-003": {
    "answer": "C",
    "explanation": "Group first, then aggregate with sum.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.groupBy.html"
  },
  "D3-004": {
    "answer": "D",
    "explanation": "A cross join returns the Cartesian product.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.join.html"
  },
  "D3-005": {
    "answer": "C",
    "explanation": "dropna with subset checks only that column. drop removes a column.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.dropna.html"
  },
  "D3-006": {
    "answer": "B",
    "explanation": "A view stores only the query.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-ddl-create-view"
  },
  "D3-007": {
    "answer": "D",
    "explanation": "union resolves columns by position.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.unionByName.html"
  },
  "D3-008": {
    "answer": "C",
    "explanation": "DROP ROW drops invalid records. With no action, they are kept and counted.",
    "source": "https://docs.databricks.com/aws/en/ldp/expectations"
  },
  "D3-009": {
    "answer": "B",
    "explanation": "A window with row_number gives a deterministic choice when timestamps are unique.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.functions.row_number.html"
  },
  "D3-010": {
    "answer": "C",
    "explanation": "Smaller partitions need less memory per task.",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page"
  },
  "D3-011": {
    "answer": "B",
    "explanation": "Streaming tables suit incremental processing of growing data.",
    "source": "https://docs.databricks.com/aws/en/ldp/concepts/"
  },
  "D3-012": {
    "answer": "C",
    "explanation": "Wrap the small side in broadcast().",
    "source": "https://docs.databricks.com/spark/latest/spark-sql/language-manual/sql-ref-syntax-qry-select-hints.html"
  },
  "D3-013": {
    "answer": "C",
    "explanation": "Use withColumn with Column.cast.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.Column.cast.html"
  },
  "D3-014": {
    "answer": "B",
    "explanation": "fillna accepts a column-to-value mapping.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.fillna.html"
  },
  "D3-015": {
    "answer": "A",
    "explanation": "Standard views do not store results.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-ddl-create-view"
  },
  "D3-016": {
    "answer": "A",
    "explanation": "A left join keeps all rows of the left DataFrame.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.join.html"
  },
  "D3-017": {
    "answer": "C",
    "explanation": "Too many tiny partitions add overhead.",
    "source": "https://docs.databricks.com/aws/en/optimizations/aqe"
  },
  "D3-018": {
    "answer": "B",
    "explanation": "unionByName matches columns by name; union matches by position.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.unionByName.html"
  },
  "D3-019": {
    "answer": "A",
    "explanation": "summary returns summary statistics.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.summary.html"
  },
  "D3-020": {
    "answer": "B",
    "explanation": "Warn writes the records and reports metrics.",
    "source": "https://docs.databricks.com/aws/en/ldp/expectations"
  },
  "D3-021": {
    "answer": "C",
    "explanation": "Use CREATE MATERIALIZED VIEW ... AS SELECT.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-ddl-create-materialized-view"
  },
  "D3-022": {
    "answer": "D",
    "explanation": "Streaming tables suit append-only ingestion.",
    "source": "https://docs.databricks.com/aws/en/ldp/best-practices/"
  },
  "D3-023": {
    "answer": "D",
    "explanation": "expect_or_fail or ON VIOLATION FAIL UPDATE stops processing.",
    "source": "https://docs.databricks.com/aws/en/ldp/expectations"
  },
  "D3-024": {
    "answer": "A",
    "explanation": "Broadcasting the small side can remove the expensive shuffle.",
    "source": "https://docs.databricks.com/spark/latest/spark-sql/language-manual/sql-ref-syntax-qry-select-hints.html"
  },
  "D3-025": {
    "answer": "B",
    "explanation": "Duplicate keys multiply matching rows.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.join.html"
  },
  "D3-026": {
    "answer": "C",
    "explanation": "Bronze is raw, silver is cleaned, gold is business-ready.",
    "source": "https://docs.databricks.com/aws/en/lakehouse/medallion"
  },
  "D3-027": {
    "answer": "B",
    "explanation": "Broadcasting a small table avoids moving the large one.",
    "source": "https://docs.databricks.com/spark/latest/spark-sql/language-manual/sql-ref-syntax-qry-select-hints.html"
  },
  "D3-028": {
    "answer": "D",
    "explanation": "Pass a list of column names for a multi-key join.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.join.html"
  },
  "D3-029": {
    "answer": "C",
    "explanation": "explode turns array elements into rows.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.functions.explode.html"
  },
  "D3-030": {
    "answer": "D",
    "explanation": "Approximation trades precision for performance.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/functions/approx_count_distinct"
  },
  "D3-031": {
    "answer": "A",
    "explanation": "The arguments are the existing name, then the new name.",
    "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.withColumnRenamed.html"
  },
  "D3-032": {
    "answer": "D",
    "explanation": "Materialized views hold precomputed results.",
    "source": "https://docs.databricks.com/aws/en/ldp/concepts/"
  },
  "D3-033": {
    "answer": "D",
    "explanation": "Large broadcasts are a common cause of memory errors.",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/spark-memory-issues"
  },
  "D4-001": {
    "answer": "D",
    "explanation": "It keeps the job running.",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers"
  },
  "D4-002": {
    "answer": "B",
    "explanation": "Repair saves time and cost.",
    "source": "https://docs.databricks.com/aws/en/jobs/repair-job-failures"
  },
  "D4-003": {
    "answer": "D",
    "explanation": "For each adds looping to a job.",
    "source": "https://docs.databricks.com/gcp/en/jobs/tasks/for-each"
  },
  "D4-004": {
    "answer": "A",
    "explanation": "Time-based triggers are not available in serverless notebooks or jobs.",
    "source": "https://docs.databricks.com/aws/en/compute/serverless/streaming"
  },
  "D4-005": {
    "answer": "A",
    "explanation": "Inputs are given as a JSON array.",
    "source": "https://docs.databricks.com/gcp/en/jobs/tasks/for-each"
  },
  "D4-006": {
    "answer": "D",
    "explanation": "A time-based requirement calls for a schedule.",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers"
  },
  "D4-007": {
    "answer": "B",
    "explanation": "Task values pass small values between tasks.",
    "source": "https://docs.databricks.com/aws/en/jobs/task-values"
  },
  "D4-008": {
    "answer": "C",
    "explanation": "Default concurrency is 1.",
    "source": "https://docs.databricks.com/gcp/en/jobs/tasks/for-each"
  },
  "D4-009": {
    "answer": "B",
    "explanation": "File arrival is a data-driven trigger.",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers"
  },
  "D4-010": {
    "answer": "D",
    "explanation": "Downstream tasks depend on the true or false outcome.",
    "source": "https://docs.databricks.com/aws/en/jobs/run-if"
  },
  "D4-011": {
    "answer": "C",
    "explanation": "Table update triggers react to data changes.",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers"
  },
  "D4-012": {
    "answer": "C",
    "explanation": "Parallel branches shorten the run while respecting dependencies.",
    "source": "https://docs.databricks.com/aws/en/jobs/run-if"
  },
  "D4-013": {
    "answer": "B",
    "explanation": "All done waits for completion regardless of outcome.",
    "source": "https://docs.databricks.com/aws/en/jobs/run-if"
  },
  "D4-014": {
    "answer": "B",
    "explanation": "Dependencies define execution order.",
    "source": "https://docs.databricks.com/aws/en/jobs/"
  },
  "D4-015": {
    "answer": "D",
    "explanation": "Retries handle transient errors.",
    "source": "https://docs.databricks.com/aws/en/jobs/control-flow"
  },
  "D4-016": {
    "answer": "A",
    "explanation": "Dynamic value references use tasks.<name>.values.<key>.",
    "source": "https://docs.databricks.com/aws/en/jobs/dynamic-value-references"
  },
  "D4-017": {
    "answer": "D",
    "explanation": "It provides two branches from a boolean test.",
    "source": "https://docs.databricks.com/aws/en/jobs/run-if"
  },
  "D4-018": {
    "answer": "D",
    "explanation": "For each passes a value per iteration and can run them in parallel.",
    "source": "https://docs.databricks.com/gcp/en/jobs/tasks/for-each"
  },
  "D4-019": {
    "answer": "C",
    "explanation": "Repair reruns the failed and dependent tasks.",
    "source": "https://docs.databricks.com/aws/en/jobs/repair-job-failures"
  },
  "D4-020": {
    "answer": "A",
    "explanation": "The pipeline task orchestrates a pipeline.",
    "source": "https://docs.databricks.com/aws/en/jobs/tasks/pipeline"
  },
  "D4-021": {
    "answer": "C",
    "explanation": "Data-driven triggers align runs with availability.",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers"
  },
  "D4-022": {
    "answer": "B",
    "explanation": "This condition targets failure handling.",
    "source": "https://docs.databricks.com/aws/en/jobs/run-if"
  },
  "D4-023": {
    "answer": "A",
    "explanation": "Maximum concurrent runs defaults to 1 and can be raised.",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers"
  },
  "D4-024": {
    "answer": "D",
    "explanation": "This dynamic value reference exposes the trigger location.",
    "source": "https://docs.databricks.com/aws/en/jobs/dynamic-value-references"
  },
  "D5-001": {
    "answer": "C",
    "explanation": "Validate first, then deploy.",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  "D5-002": {
    "answer": "B",
    "explanation": "Pull requests are opened and reviewed through the Git provider.",
    "source": "https://docs.databricks.com/aws/en/repos/ci-cd"
  },
  "D5-003": {
    "answer": "B",
    "explanation": "Git folders support common Git operations.",
    "source": "https://docs.databricks.com/aws/en/repos/git-folders-concepts"
  },
  "D5-004": {
    "answer": "D",
    "explanation": "validate checks settings against schemas.",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  "D5-005": {
    "answer": "C",
    "explanation": "databricks.yml defines the bundle and its targets.",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/settings"
  },
  "D5-006": {
    "answer": "A",
    "explanation": "Variables and targets separate configuration from code.",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/variables"
  },
  "D5-007": {
    "answer": "B",
    "explanation": "Bundles express resources and code as configuration.",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/"
  },
  "D5-008": {
    "answer": "A",
    "explanation": "BUNDLE_VAR_<name> sets a variable; a --var flag also exists.",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/variables"
  },
  "D5-009": {
    "answer": "D",
    "explanation": "bundle run takes a target and resource key.",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/settings"
  },
  "D5-010": {
    "answer": "A",
    "explanation": "Production folders should change through automation.",
    "source": "https://docs.databricks.com/aws/en/repos/ci-cd"
  },
  "D5-011": {
    "answer": "A",
    "explanation": "Without -t the default target is used.",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/settings"
  },
  "D5-012": {
    "answer": "A",
    "explanation": "Each user should work in their own folder.",
    "source": "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  "D5-013": {
    "answer": "C",
    "explanation": "Git folders support conflict resolution.",
    "source": "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  "D5-014": {
    "answer": "B",
    "explanation": "Custom variables use the ${var.<name>} form.",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/variables"
  },
  "D5-015": {
    "answer": "D",
    "explanation": "Targets can override variable values.",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/variables"
  },
  "D6-001": {
    "answer": "C",
    "explanation": "A script that exits with an error blocks startup.",
    "source": "https://docs.databricks.com/aws/en/compute/troubleshooting/cluster-error-codes"
  },
  "D6-002": {
    "answer": "A",
    "explanation": "Notebook-scoped libraries isolate dependencies.",
    "source": "https://docs.databricks.com/aws/en/libraries/notebooks-python-libraries"
  },
  "D6-003": {
    "answer": "C",
    "explanation": "CLUSTER BY enables liquid clustering.",
    "source": "https://docs.databricks.com/aws/en/tables/clustering"
  },
  "D6-004": {
    "answer": "D",
    "explanation": "collect brings all rows to the driver.",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/spark-memory-issues"
  },
  "D6-005": {
    "answer": "C",
    "explanation": "It is not combined with partitioning or ZORDER.",
    "source": "https://docs.databricks.com/aws/en/tables/clustering"
  },
  "D6-006": {
    "answer": "C",
    "explanation": "A few slow tasks hold up the stage.",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page"
  },
  "D6-007": {
    "answer": "C",
    "explanation": "A large gap between maximum and upper percentiles suggests skew.",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page"
  },
  "D6-008": {
    "answer": "A",
    "explanation": "These force work into a single partition.",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/one-spark-task"
  },
  "D6-009": {
    "answer": "D",
    "explanation": "The runs matrix view shows duration trends per task.",
    "source": "https://docs.databricks.com/aws/en/jobs/monitor"
  },
  "D6-010": {
    "answer": "C",
    "explanation": "Automatic liquid clustering uses CLUSTER BY AUTO.",
    "source": "https://docs.databricks.com/aws/en/tables/clustering"
  },
  "D6-011": {
    "answer": "B",
    "explanation": "Spill adds costly disk I/O.",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page"
  },
  "D6-012": {
    "answer": "B",
    "explanation": "Reducing memory pressure per task limits spill.",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page"
  },
  "D6-013": {
    "answer": "B",
    "explanation": "It automates table maintenance.",
    "source": "https://docs.databricks.com/aws/en/optimizations/predictive-optimization"
  },
  "D6-014": {
    "answer": "D",
    "explanation": "Clustering keys can be redefined without rewriting existing data.",
    "source": "https://docs.databricks.com/aws/en/tables/clustering"
  },
  "D6-015": {
    "answer": "B",
    "explanation": "Phases include queued, waiting for resources, library installation, and running.",
    "source": "https://docs.databricks.com/gcp/en/jobs/diagnose-job-performance"
  },
  "D7-001": {
    "answer": "C",
    "explanation": "Use GRANT privilege ON object TO principal. USE privileges on parents are also needed.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-privileges"
  },
  "D7-002": {
    "answer": "A",
    "explanation": "REVOKE ... FROM removes a grant.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-privileges"
  },
  "D7-003": {
    "answer": "B",
    "explanation": "SET MASK hides values at query time without rewriting data.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/manually-apply"
  },
  "D7-004": {
    "answer": "B",
    "explanation": "SET MANAGED keeps name, permissions, and history.",
    "source": "https://docs.databricks.com/aws/en/tables/convert-to-managed"
  },
  "D7-005": {
    "answer": "A",
    "explanation": "ABAC policies attach higher in the hierarchy and scale.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/"
  },
  "D7-006": {
    "answer": "A",
    "explanation": "Attributes are represented by governed tags.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/core-concepts"
  },
  "D7-007": {
    "answer": "D",
    "explanation": "The default recovery period is 7 days.",
    "source": "https://docs.databricks.com/aws/en/delta/drop-table"
  },
  "D7-008": {
    "answer": "A",
    "explanation": "SHOW GRANTS displays privileges.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/security-show-grant"
  },
  "D7-009": {
    "answer": "C",
    "explanation": "Owners or holders of MANAGE can manage privileges (with usage on parents).",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-privileges"
  },
  "D7-010": {
    "answer": "A",
    "explanation": "Managed tables are the default and recommended type.",
    "source": "https://docs.databricks.com/aws/en/tables/managed"
  },
  "D7-011": {
    "answer": "B",
    "explanation": "Remove or narrow the grant where it was made.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/permissions-concepts"
  },
  "D7-012": {
    "answer": "C",
    "explanation": "Unity Catalog does not manage the external data lifecycle.",
    "source": "https://docs.databricks.com/aws/en/delta/drop-table"
  },
  "D7-013": {
    "answer": "A",
    "explanation": "Rows evaluating to false are excluded.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/manually-apply"
  },
  "D7-014": {
    "answer": "D",
    "explanation": "Table-level filters suit per-table logic.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/"
  },
  "D7-015": {
    "answer": "B",
    "explanation": "Unity Catalog uses a different model from the Hive metastore.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/table-acls/object-privileges"
  },
  "D7-016": {
    "answer": "D",
    "explanation": "Reading a table requires usage privileges on parents.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/privileges-reference"
  },
  "D7-017": {
    "answer": "D",
    "explanation": "Grant only what the task needs.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/manage-privileges/"
  },
  "D7-018": {
    "answer": "B",
    "explanation": "Schema-level grants inherit to future tables.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/permissions-concepts"
  },
  "D7-019": {
    "answer": "A",
    "explanation": "SET ROW FILTER binds the function to columns.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/manually-apply"
  },
  "D7-020": {
    "answer": "B",
    "explanation": "BROWSE supports discovery without data access.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/privileges-reference"
  },
  "D7-021": {
    "answer": "D",
    "explanation": "External tables leave the data lifecycle to you.",
    "source": "https://docs.databricks.com/aws/en/tables/external"
  },
  "D7-022": {
    "answer": "D",
    "explanation": "Privileges flow down the hierarchy.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/permissions-concepts"
  }
};
