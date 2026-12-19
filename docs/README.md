# USports Documentation

Index of project documentation for **Fall 2026 CS262 Group A** ([trekkateer/usports](https://github.com/trekkateer/usports)).

## Start Here
* [Repository README](../README.md) — Vision statement, local setup (team DB vs. isolated fork DB), test commands, and top-level layout.
* [Architecture & Data Flow](Architecture.md) — System layers, request/auth lifecycle, API surface, notifications, and detailed repo tree.

## Product & Design
* [Product Overview](Product%20Overview.md) — Problem statement, MVP scope, competitive context, functional requirements (`FR-1`–`FR-44`), and user stories.
* [Software Design](SoftwareDesign.md) — SRS/SDD, system features, RLS notes, and **Section 1.5 (Definitions and Acronyms)** (replaces a separate `glossary.md`).
* [Database Design](database-design.md) — PostgreSQL ERD, enums, and relational tables.

## Engineering & Testing
* [Coding Standard](../docs/CodingStandard.md) — TypeScript, Expo, Express, Jest, security, and PR conventions.
* [Usability Test Script](usability/test-script.md) — Scenarios and steps used during usability testing.
* [Usability Test Report](usability/test-report.md) — Findings, observations, and recent fixes.
* [CI Workflow](../.github/workflows/ci.yml) — Automated client (Node 20) and server (Node 22) test runs on `main` and `dev`.
