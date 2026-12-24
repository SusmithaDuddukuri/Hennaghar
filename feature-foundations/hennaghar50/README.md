# Add supplier directory

## Purpose

Maintains supplier contact details and material categories.

## Module

```javascript
import {
    createRecord,
    searchRecords,
    summarizeRecords
} from "./supplier-directory.js";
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
