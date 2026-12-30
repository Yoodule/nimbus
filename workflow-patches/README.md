# CPA Agent Activity integration patch

The results page now uses the **campaign ID** as its lookup key. It does not read task IDs from prospect rows. Nimbus keeps each FastMCP task UUID internally and exposes the campaign's runs through the Gateway campaign activity endpoint.

## Gateway changes

- `execute_tool` accepts an optional top-level `campaign_id` metadata field.
- The field is not forwarded to the downstream MCP tool.
- When a top-level `nimbus_agent` run creates its task row, the Gateway stores `campaignId` in the existing `task.payload` JSON.
- `GET /api/tasks/campaign/{campaignId}` returns the task summaries for that campaign. The page then uses each returned task ID only to fetch that run's transcript from the existing `GET /api/tasks/{id}` route.

## n8n wiring required

The two existing workflows still need these small input changes before end-to-end verification:

1. In `Automated Campaign Lists` (`CuSYRS7kQMCU91Wk`), pass the current `campaignId` into the `02_Shared | Desktop Utility` (`EP7sqorBrsmXUTxZ`) subworkflow input.
2. In `02_Shared | Desktop Utility`, on the existing `Exa Search via Nimbus Gateway` call to `execute_tool`, set its top-level `campaign_id` parameter to the `campaignId` received from `When Executed by Another Workflow`. This is metadata on the Gateway wrapper, not part of `arguments` sent to `nimbus_agent`.
3. The `Normalize Nimbus Agent Result` and `Format Lead Rows` code replacements are in `cpa-agent-activity.json`. The format replacement intentionally does not add an `Agent Task ID` column/property to prospect rows.

## Status

Gateway and results-page changes are prepared in the temporary repositories only. The n8n Code node replacements and wiring instructions are prepared, but no live workflow has been changed and nothing has been deployed.
