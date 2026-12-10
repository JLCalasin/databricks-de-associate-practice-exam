// Domain 7: Governance and Security
// Question text and choices only. Answer keys remain in ../../answers/answer-key.js.
const DOMAIN_7_QUESTIONS = [
  {
    "id": "D7-001",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "Which statement lets the group `analysts` read one table?",
    "choices": {
      "A": "`` ALLOW SELECT TO `analysts` ON main.sales.orders ``",
      "B": "`` GRANT READ TABLE main.sales.orders FOR `analysts` ``",
      "C": "`` GRANT SELECT ON TABLE main.sales.orders TO `analysts` ``",
      "D": "`` GRANT `analysts` SELECT FROM main.sales.orders ``"
    }
  },
  {
    "id": "D7-002",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "Which statement removes a schema-level `SELECT` grant from the group `interns`?",
    "choices": {
      "A": "`` REVOKE SELECT ON SCHEMA main.sales FROM `interns` ``",
      "B": "`` GRANT NONE ON SCHEMA main.sales TO `interns` ``",
      "C": "`` DROP GRANT SELECT main.sales TO `interns` ``",
      "D": "`` REMOVE SELECT FROM `interns` ON SCHEMA main.sales ``"
    }
  },
  {
    "id": "D7-003",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "Function `mask_email` exists. Which statement applies it as a column mask?",
    "choices": {
      "A": "`UPDATE users SET email = mask_email(email)`",
      "B": "`ALTER TABLE users ALTER COLUMN email SET MASK mask_email`",
      "C": "`ALTER TABLE users SET ROW FILTER mask_email ON (email)`",
      "D": "`GRANT MASK mask_email ON COLUMN users.email`"
    }
  },
  {
    "id": "D7-004",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "Which statement converts a Unity Catalog external Delta table to a managed table on a supported runtime?",
    "choices": {
      "A": "`CONVERT TABLE c.s.t TO INTERNAL`",
      "B": "`ALTER TABLE c.s.t SET MANAGED`",
      "C": "`ALTER TABLE c.s.t DROP LOCATION`",
      "D": "`MSCK REPAIR TABLE c.s.t MANAGED`"
    }
  },
  {
    "id": "D7-005",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "The same PII masking must apply across many tables, set centrally so table owners cannot remove it. What fits best?",
    "choices": {
      "A": "An ABAC column mask policy based on governed tags",
      "B": "A separate manual mask on each table by its owner",
      "C": "A job notification",
      "D": "A copy of each table without PII"
    }
  },
  {
    "id": "D7-006",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "What do Unity Catalog ABAC policies use to decide which data they protect?",
    "choices": {
      "A": "Governed tags on securable objects",
      "B": "The order in which tables were created",
      "C": "The file extension of source data",
      "D": "The name of the SQL warehouse"
    }
  },
  {
    "id": "D7-007",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "What happens by default when a Unity Catalog managed table is dropped?",
    "choices": {
      "A": "Its data is removed immediately and cannot be recovered",
      "B": "Its data stays in place indefinitely until someone deletes the files",
      "C": "It is converted to an external table that keeps the same name",
      "D": "Its data is marked for deletion, and it can be undropped within the recovery period"
    }
  },
  {
    "id": "D7-008",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "Which statement lists the privileges granted on a table?",
    "choices": {
      "A": "`SHOW GRANTS ON TABLE main.sales.orders`",
      "B": "`LIST PRIVILEGES FROM main.sales.orders`",
      "C": "`SELECT GRANTS(main.sales.orders)`",
      "D": "`DESCRIBE USERS main.sales.orders`"
    }
  },
  {
    "id": "D7-009",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "A data steward who does not own a table must manage its grants. Which privilege is designed for this?",
    "choices": {
      "A": "`MODIFY`",
      "B": "`SELECT`",
      "C": "`MANAGE`",
      "D": "`USE SCHEMA`"
    }
  },
  {
    "id": "D7-010",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "A team creates a new Delta table and wants Databricks to manage storage and optimization. Which type should it use?",
    "choices": {
      "A": "Unity Catalog managed table",
      "B": "Unity Catalog external table",
      "C": "Legacy Hive external table",
      "D": "Foreign table"
    }
  },
  {
    "id": "D7-011",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "`SELECT` was granted to a group on a catalog. An admin revokes `SELECT` on one table in it, but access remains. Why?",
    "choices": {
      "A": "Table revokes apply only to external tables",
      "B": "The group still inherits the catalog-level grant",
      "C": "Revokes take effect only after the table is recreated",
      "D": "The group became the table owner"
    }
  },
  {
    "id": "D7-012",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "What happens to the underlying files when a Unity Catalog external table is dropped?",
    "choices": {
      "A": "They are deleted immediately",
      "B": "They are converted to a managed table",
      "C": "They remain in cloud storage",
      "D": "They are moved to the workspace trash"
    }
  },
  {
    "id": "D7-013",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "What does a row filter function return for each row?",
    "choices": {
      "A": "A boolean that decides whether the row is visible",
      "B": "The number of rows the current user may retrieve",
      "C": "The list of groups that are allowed to read the row",
      "D": "The masked value that should replace a sensitive column"
    }
  },
  {
    "id": "D7-014",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "One table needs special row-filtering logic that applies nowhere else. Which approach is suitable?",
    "choices": {
      "A": "A metastore-wide deny of all reads",
      "B": "Liquid clustering",
      "C": "A For each task",
      "D": "A table-level row filter"
    }
  },
  {
    "id": "D7-015",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "A colleague wants to run the SQL `DENY` statement on a Unity Catalog table. Which guidance is accurate?",
    "choices": {
      "A": "Run `DENY` first, then `GRANT`, because Unity Catalog applies them in order",
      "B": "SQL `DENY` belongs to the legacy Hive metastore model; use grants and revokes, or ABAC DENY policies (Beta)",
      "C": "Use `DENY`, which Unity Catalog treats as a permanent form of `REVOKE`",
      "D": "`DENY` works the same in Unity Catalog and is required to remove inherited grants"
    }
  },
  {
    "id": "D7-016",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "A user has `SELECT` on a table but cannot query it. Which privileges are likely missing?",
    "choices": {
      "A": "`CREATE CATALOG` and `CREATE SCHEMA`",
      "B": "`CREATE TABLE` and `MODIFY` on the table",
      "C": "`APPLY TAG` and `BROWSE` on the metastore",
      "D": "`USE CATALOG` and `USE SCHEMA` on its parents"
    }
  },
  {
    "id": "D7-017",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "Engineers who already have `USE CATALOG` must create tables in one schema with least privilege. What should they receive?",
    "choices": {
      "A": "Ownership of the metastore",
      "B": "`ALL PRIVILEGES` on the catalog",
      "C": "`SELECT` on all catalogs",
      "D": "`USE SCHEMA` and `CREATE TABLE` on that schema"
    }
  },
  {
    "id": "D7-018",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "A group must read all current and future tables in one schema, and already has `USE CATALOG`. What should be granted on the schema?",
    "choices": {
      "A": "`SELECT` on each existing table, one at a time",
      "B": "`USE SCHEMA` and `SELECT`",
      "C": "`ALL PRIVILEGES` on the metastore",
      "D": "`MODIFY` only"
    }
  },
  {
    "id": "D7-019",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "Function `region_filter` exists. Which statement applies it using the `region` column?",
    "choices": {
      "A": "`ALTER TABLE sales SET ROW FILTER region_filter ON (region)`",
      "B": "`CREATE FILTER ON sales.region USING region_filter`",
      "C": "`DELETE FROM sales WHERE NOT region_filter(region)`",
      "D": "`ALTER TABLE sales ALTER COLUMN region SET MASK region_filter`"
    }
  },
  {
    "id": "D7-020",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "Users should discover that data exists and view metadata without being able to read rows. Which privilege fits?",
    "choices": {
      "A": "`MODIFY`",
      "B": "`BROWSE`",
      "C": "`SELECT`",
      "D": "`CREATE TABLE`"
    }
  },
  {
    "id": "D7-021",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "Existing files must stay in a storage location your organization controls and be used by other tools. Which table type fits?",
    "choices": {
      "A": "Temporary view",
      "B": "Managed table",
      "C": "Materialized view",
      "D": "External table"
    }
  },
  {
    "id": "D7-022",
    "domain": 7,
    "domainTitle": "Governance and Security",
    "weight": "15%",
    "question": "How does privilege inheritance work in Unity Catalog?",
    "choices": {
      "A": "A grant on a child object is passed up to its parent container",
      "B": "A grant on a table also applies to the other tables in its schema",
      "C": "A grant on a container applies only to objects that exist at that time",
      "D": "A grant on a container applies to its current and future child objects"
    }
  }
];
