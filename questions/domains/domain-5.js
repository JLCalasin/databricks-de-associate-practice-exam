// Domain 5: Implementing CI/CD
// Question text and choices only. Answer keys remain in ../../answers/answer-key.js.
const DOMAIN_5_QUESTIONS = [
  {
    "id": "D5-001",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "Which commands check the configuration and then deploy to the `prod` target?",
    "choices": {
      "A": "`databricks bundle run -t prod` then `databricks bundle validate -t prod`",
      "B": "`databricks deploy bundle --check prod`",
      "C": "`databricks bundle validate -t prod` then `databricks bundle deploy -t prod`",
      "D": "`databricks bundle push prod` then `databricks bundle check prod`"
    }
  },
  {
    "id": "D5-002",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "A change in a Git folder must be reviewed before reaching `main`. What is the right flow?",
    "choices": {
      "A": "Deploy the branch to production, then merge after users confirm it",
      "B": "Commit and push to a feature branch, then open a pull request",
      "C": "Push to `main` from a second Git folder that reviewers can open",
      "D": "Commit directly to `main`, then request a review of that commit"
    }
  },
  {
    "id": "D5-003",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "What do Databricks Git folders provide?",
    "choices": {
      "A": "A built-in Git server that hosts repositories for the account",
      "B": "A visual Git client and API inside the workspace",
      "C": "A deployment engine that reads `databricks.yml` and creates jobs",
      "D": "A table versioning feature that records each write as a commit"
    }
  },
  {
    "id": "D5-004",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "A CI pipeline should catch invalid bundle configuration before deployment. Which command should it run first?",
    "choices": {
      "A": "`databricks bundle run`",
      "B": "`databricks bundle deploy`",
      "C": "`databricks bundle destroy`",
      "D": "`databricks bundle validate`"
    }
  },
  {
    "id": "D5-005",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "Which file holds the main configuration of a bundle?",
    "choices": {
      "A": "`requirements.txt`",
      "B": "`catalog.sql`",
      "C": "`databricks.yml`",
      "D": "`cluster.json`"
    }
  },
  {
    "id": "D5-006",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "One job definition must write to different catalogs in dev, test, and prod. What is the best approach?",
    "choices": {
      "A": "A bundle variable with an override for each target",
      "B": "Three manually edited copies of the notebook",
      "C": "A different Git provider for each environment",
      "D": "A hard-coded production catalog everywhere"
    }
  },
  {
    "id": "D5-007",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "What are Declarative Automation Bundles (formerly Databricks Asset Bundles) used for?",
    "choices": {
      "A": "Storing notebook version history in place of a Git provider",
      "B": "Defining projects as files so they can be validated, deployed, and run",
      "C": "Granting a set of privileges to user groups across several workspaces",
      "D": "Packaging Delta tables and their history for transfer between catalogs"
    }
  },
  {
    "id": "D5-008",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "A CI system must supply a value for the bundle variable `catalog` without editing YAML. Which option works?",
    "choices": {
      "A": "Set the environment variable `BUNDLE_VAR_catalog`",
      "B": "Add a comment to the pull request",
      "C": "Rename the target to the catalog name",
      "D": "Set the environment variable `DATABRICKS_YML`"
    }
  },
  {
    "id": "D5-009",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "Which command runs the job `my_job` in the `dev` target?",
    "choices": {
      "A": "`databricks bundle deploy -t my_job dev`",
      "B": "`databricks jobs bundle my_job --validate`",
      "C": "`databricks bundle start my_job=dev`",
      "D": "`databricks bundle run -t dev my_job`"
    }
  },
  {
    "id": "D5-010",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "A production Git folder should always match code approved in the release branch. How should it be updated?",
    "choices": {
      "A": "Only by automation after pull requests are merged",
      "B": "By switching it to each feature branch for testing",
      "C": "By any developer editing files directly",
      "D": "By copying files from personal folders"
    }
  },
  {
    "id": "D5-011",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "A bundle marks `dev` as the default target. How do you deploy it to `prod`?",
    "choices": {
      "A": "Run `databricks bundle deploy -t prod`",
      "B": "Rename the bundle to `prod`",
      "C": "Run `databricks bundle deploy` with no options",
      "D": "Run `databricks bundle validate --default`"
    }
  },
  {
    "id": "D5-012",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "Two developers share one Git folder, and switching branches disrupts each other. What is the recommended practice?",
    "choices": {
      "A": "Give each developer a separate Git folder and branch",
      "B": "Share one folder and have both developers commit directly to `main`",
      "C": "Keep one shared folder and agree on times for switching branches",
      "D": "Export notebooks to personal folders and merge the copies by hand"
    }
  },
  {
    "id": "D5-013",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "Pulling remote changes produces a conflict with local edits in a Git folder. What should you do?",
    "choices": {
      "A": "Delete the Git folder's branch on the remote and push again",
      "B": "Create a new bundle target so both versions can be kept",
      "C": "Resolve the merge conflict, then commit and push",
      "D": "Force a deployment, which merges the two versions automatically"
    }
  },
  {
    "id": "D5-014",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "How is a custom bundle variable named `catalog` referenced in configuration?",
    "choices": {
      "A": "`%(catalog)s`",
      "B": "`${var.catalog}`",
      "C": "`$catalog.var`",
      "D": "`{{catalog}}`"
    }
  },
  {
    "id": "D5-015",
    "domain": 5,
    "domainTitle": "Implementing CI/CD",
    "weight": "10%",
    "question": "Which YAML gives the `prod` target its own value for a declared variable?",
    "choices": {
      "A": "`variables: {prod: {targets: prod_cat}}`",
      "B": "`prod: {override: {var.catalog: prod_cat}}`",
      "C": "`bundle: {catalog: {prod: prod_cat}}`",
      "D": "`targets: {prod: {variables: {catalog: prod_cat}}}`"
    }
  }
];
