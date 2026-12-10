// Domain 4: Working with Lakeflow Jobs
// Question text and choices only. Answer keys remain in ../../answers/answer-key.js.
const DOMAIN_4_QUESTIONS = [
  {
    "id": "D4-001",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "How does a continuous trigger behave?",
    "choices": {
      "A": "It keeps several runs active so that one starts for each new table row",
      "B": "It starts a new run at a fixed time interval set with a cron expression",
      "C": "It starts a new run only when new files arrive in a storage location",
      "D": "It starts a new run whenever the current run completes or fails"
    }
  },
  {
    "id": "D4-002",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "What is the benefit of repairing a failed job run?",
    "choices": {
      "A": "Failed tasks are marked as successful so downstream tasks can start",
      "B": "Unsuccessful and dependent tasks rerun without repeating all successful work",
      "C": "Every task reruns from the start, keeping the same run identifier",
      "D": "Only the single failed task reruns, and downstream tasks stay skipped"
    }
  },
  {
    "id": "D4-003",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "What is the purpose of a For each task?",
    "choices": {
      "A": "To run all downstream tasks once any upstream task finishes",
      "B": "To choose one of two branches from a boolean expression",
      "C": "To retry a failed task repeatedly until it finally succeeds",
      "D": "To run a nested task once for each value in an input array"
    }
  },
  {
    "id": "D4-004",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "A stream with a `processingTime` trigger fails on serverless job compute. Which change is appropriate if low latency is not required?",
    "choices": {
      "A": "Use an `availableNow` trigger",
      "B": "Move the code into a column mask",
      "C": "Add more retries and keep the trigger",
      "D": "Use a `continuous` Structured Streaming trigger"
    }
  },
  {
    "id": "D4-005",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "A For each task should loop over three regions. Which input is valid?",
    "choices": {
      "A": "`[\"us\", \"eu\", \"apac\"]`",
      "B": "`FOR region IN (us, eu, apac)`",
      "C": "`us; eu; apac`",
      "D": "`{us | eu | apac}`"
    }
  },
  {
    "id": "D4-006",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "A finance report must be built at 6:00 every weekday, regardless of when data last changed. Which trigger fits?",
    "choices": {
      "A": "Continuous",
      "B": "Table update",
      "C": "File arrival",
      "D": "Scheduled"
    }
  },
  {
    "id": "D4-007",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "Which code in a notebook task publishes a row count for later tasks?",
    "choices": {
      "A": "`dbutils.widgets.set(\"row_count\", n)`",
      "B": "`dbutils.jobs.taskValues.set(key=\"row_count\", value=n)`",
      "C": "`spark.conf.publish(\"row_count\", n)`",
      "D": "`dbutils.secrets.put(\"row_count\", n)`"
    }
  },
  {
    "id": "D4-008",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "A For each task with no concurrency setting processes its items one at a time and is too slow. What should change?",
    "choices": {
      "A": "Raise the retry count so more iterations can start together",
      "B": "Raise the job's maximum concurrent runs and keep other settings",
      "C": "Raise its concurrency value from the default of 1",
      "D": "Split the input array into a single comma-separated string"
    }
  },
  {
    "id": "D4-009",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "Partner files land in a Unity Catalog storage location at unpredictable times. Processing should start when they arrive. Which trigger fits?",
    "choices": {
      "A": "Job on a one-minute cron regardless of data",
      "B": "File arrival",
      "C": "Scheduled once a week",
      "D": "Manual"
    }
  },
  {
    "id": "D4-010",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "What does an If/else condition task do?",
    "choices": {
      "A": "Runs a nested task once for every value in an input array",
      "B": "Retries the previous task when its error looks transient",
      "C": "Starts the job when a boolean column in a table is updated",
      "D": "Branches the job based on the result of a boolean expression"
    }
  },
  {
    "id": "D4-011",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "A job should start after another team's source table receives updates. Which trigger fits best?",
    "choices": {
      "A": "Manual",
      "B": "File arrival on the notebook folder",
      "C": "Table update",
      "D": "Continuous"
    }
  },
  {
    "id": "D4-012",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "Two ingestion tasks are independent, and a transform needs both results. How should the DAG be built?",
    "choices": {
      "A": "Chain the ingestion tasks, then let transform depend only on the first",
      "B": "Run all three tasks in parallel with transform set to All done",
      "C": "Run both ingestion tasks in parallel and make transform depend on both",
      "D": "Run transform first and have both ingestion tasks depend on it"
    }
  },
  {
    "id": "D4-013",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "A cleanup task must run after its upstream tasks finish, whether they succeed or fail. Which Run if condition fits?",
    "choices": {
      "A": "All succeeded",
      "B": "All done",
      "C": "At least one succeeded",
      "D": "All failed"
    }
  },
  {
    "id": "D4-014",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "In Lakeflow Jobs, what forms the DAG of a job?",
    "choices": {
      "A": "Tables connected by foreign keys",
      "B": "Tasks connected by their dependencies",
      "C": "Files connected by folder paths",
      "D": "Users connected by group membership"
    }
  },
  {
    "id": "D4-015",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "A task sometimes fails because of a brief network error and succeeds when rerun. What should you configure?",
    "choices": {
      "A": "A column mask",
      "B": "A larger For each input list",
      "C": "A second identical job on the same schedule",
      "D": "A retry policy on the task"
    }
  },
  {
    "id": "D4-016",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "A later task needs the `row_count` task value from task `ingest`. Which reference is correct?",
    "choices": {
      "A": "`{{tasks.ingest.values.row_count}}`",
      "B": "`${var.ingest.row_count}`",
      "C": "`{{ingest.row_count.value}}`",
      "D": "`{{job.values.ingest(row_count)}}`"
    }
  },
  {
    "id": "D4-017",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "Transformation should run only when an upstream check finds zero null keys; otherwise another task should record the problem. Which feature fits?",
    "choices": {
      "A": "Retry policy",
      "B": "Continuous trigger",
      "C": "For each task",
      "D": "If/else condition task"
    }
  },
  {
    "id": "D4-018",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "The same notebook must process 20 regions, several at once, with a different parameter each time. What is the best design?",
    "choices": {
      "A": "Twenty copied jobs maintained by hand",
      "B": "An If/else task with 20 expressions",
      "C": "One retry policy with 20 attempts",
      "D": "A For each task with concurrency above 1"
    }
  },
  {
    "id": "D4-019",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "Task 7 of 10 failed after the first six ran for hours. The cause is fixed. What should you do?",
    "choices": {
      "A": "Delete the job and rebuild it",
      "B": "Start a full new run and discard prior results",
      "C": "Repair the run",
      "D": "Mark the run as successful"
    }
  },
  {
    "id": "D4-020",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "Which task type runs an update of a Lakeflow pipeline inside a job?",
    "choices": {
      "A": "Pipeline task",
      "B": "If/else task",
      "C": "Dashboard task",
      "D": "For each task"
    }
  },
  {
    "id": "D4-021",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "An hourly job often finds no new data, while data sometimes waits 50 minutes to be processed. What is the best improvement?",
    "choices": {
      "A": "Add a retry policy so runs repeat until new data is found",
      "B": "Use a larger cluster so that each hourly run finishes sooner",
      "C": "Switch to a data-driven trigger such as file arrival or table update",
      "D": "Move the schedule to daily so fewer runs find nothing to do"
    }
  },
  {
    "id": "D4-022",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "A notification task should run only if at least one upstream task fails. Which condition fits?",
    "choices": {
      "A": "None failed",
      "B": "At least one failed",
      "C": "All succeeded",
      "D": "At least one succeeded"
    }
  },
  {
    "id": "D4-023",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "By default, how many runs of one job can be active at the same time?",
    "choices": {
      "A": "1",
      "B": "5",
      "C": "Unlimited",
      "D": "10"
    }
  },
  {
    "id": "D4-024",
    "domain": 4,
    "domainTitle": "Working with Lakeflow Jobs",
    "weight": "16%",
    "question": "Which reference gives a task the storage location that fired a file arrival trigger?",
    "choices": {
      "A": "`{{job.start_location}}`",
      "B": "`${bundle.file_arrival}`",
      "C": "`{{task.file.source_path}}`",
      "D": "`{{job.trigger.file_arrival.location}}`"
    }
  }
];
