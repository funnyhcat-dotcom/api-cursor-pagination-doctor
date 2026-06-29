#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditCursorPaginationDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-cursor-pagination-doctor

Audit API cursor pagination docs for request parameters, response shape, traversal, limits, ordering, opaque cursors, filters, errors, SDK loops, and performance notes.

Usage:\n  api-cursor-pagination-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditCursorPaginationDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-cursor-pagination-doctor: ${e.message}`);process.exit(2)}
