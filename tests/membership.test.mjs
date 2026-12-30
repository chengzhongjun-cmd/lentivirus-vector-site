import test from "node:test";
import assert from "node:assert/strict";
import { validAssessment, validNames, validUuid } from "../lib/member-validation.ts";

const sample = { count: 3, names: ["A","B","C","D","E"], weights: Array(10).fill(10), illustrative: Array(5).fill(false), scores: Array.from({length: 5},()=>Array(10).fill(3)) };
test("validates saved comparison shape and bounded numeric fields", () => {
  assert.equal(validAssessment(sample), true);
  assert.equal(validAssessment({...sample,count:1}), false);
  assert.equal(validAssessment({...sample,weights:[101,...Array(9).fill(0)]}),false);
  assert.equal(validAssessment({...sample,scores:[[1]]}),false);
  assert.equal(validAssessment({...sample,names:["A","B","C","D", "X".repeat(101)]}),false);
  assert.equal(validAssessment(null),false);
});
test("validates shortlist names and item identifiers", () => {
  assert.equal(validNames(["A","B"]),true);
  assert.equal(validNames([]),false);
  assert.equal(validNames(["  "]),false);
  assert.equal(validNames(Array(31).fill("A")),false);
  assert.equal(validUuid("12345678-1234-1234-1234-123456789abc"),true);
  assert.equal(validUuid("eq.other"),false);
});
