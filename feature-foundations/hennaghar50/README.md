# Add design reference tags

## Purpose

Adds searchable tags for motifs, styles and design characteristics.

## Module

```javascript
import {
    createRecord,
    searchRecords,
    summarizeRecords
} from "./design-reference-tags.js";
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
