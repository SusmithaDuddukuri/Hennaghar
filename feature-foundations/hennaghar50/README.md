# Add payment installment schedules

## Purpose

Tracks scheduled installments and outstanding service balances.

## Module

```javascript
import {
    createRecord,
    searchRecords,
    summarizeRecords
} from "./payment-installment-schedules.js";
```

## Included operations

- Validate input records.
- Create normalized records with timestamps.
- Search records using selected fields.
- Generate record summaries.
- Export records as JSON.

## Integration status

This is a standalone extension foundation. It does not include
application UI wiring, authentication, database persistence or
integration with existing Hennaghar workflows.
