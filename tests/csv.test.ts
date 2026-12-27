import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseCsv } from "../src/ingestion/csv.js";

describe("parseCsv", () => {
  it("parses standard CSV rows and trims headers", () => {
    const csv = "Entity, Code, Year, Value\nWorld,OWID_WRL,2024,42.5\n";
    const parsed = parseCsv(csv);
    assert.deepEqual(parsed.headers, ["Entity", "Code", "Year", "Value"]);
    assert.deepEqual(parsed.rows, [
      { Entity: "World", Code: "OWID_WRL", Year: "2024", Value: "42.5" },
    ]);
  });

  it("handles quoted fields with commas, escaped quotes, and CRLF line endings", () => {
    const csv =
      '\uFEFFEntity,Year,"Share of children (total, 5-17)",Note\r\n' +
      '"Asia, South",2024,7.8,"Estimated ""model"" value"\r\n';
    const parsed = parseCsv(csv);
    assert.deepEqual(parsed.headers, [
      "Entity",
      "Year",
      "Share of children (total, 5-17)",
      "Note",
    ]);
    assert.equal(parsed.rows.length, 1);
    assert.deepEqual(parsed.rows[0], {
      Entity: "Asia, South",
      Year: "2024",
      "Share of children (total, 5-17)": "7.8",
      Note: 'Estimated "model" value',
    });
  });

  it("throws on unterminated quoted fields", () => {
    assert.throws(() => parseCsv('Entity,Year\n"World,2024'), /unterminated/i);
  });
});
