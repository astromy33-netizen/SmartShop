import { test } from "node:test";
import assert from "node:assert/strict";
import { laptops } from "../src/shop/catalog";
import { defaults, matches, queryString, readQuery } from "../src/shop/filters";

const parse = (input: string) => readQuery(new URLSearchParams(input), laptops);

test("a shared catalog link restores all filters and sort order", () => {
  const filters = parse("?category=work&min=40500&max=56900&ram=16&ssd=512&brand=Dell&brand=Lenovo&sort=desc");
  const restored = parse(queryString(filters));
  assert.deepEqual(restored, filters);
  assert.deepEqual(matches(laptops, restored).map(item => item.id), ["inspiron-14", "ideapad-3"]);
  assert.equal(queryString(defaults), "");
});

test("search combines terms from the model, CPU and graphics with category filters", () => {
  const query = parse("?q=Iris+DELL+i5&category=study");
  assert.deepEqual(matches(laptops, query).map(item => item.id), ["inspiron-14"]);
  assert.equal(matches(laptops, { ...query, category: "gaming" }).length, 0);
});

test("invalid parameters are ignored, empty ranges and zero price return no matches", () => {
  assert.deepEqual(parse("?category=oops&sort=bad&min=-1&max=NaN&ram=999&brand=unknown&ssd=45"), defaults);
  assert.deepEqual(matches(laptops, parse("?min=85000&max=40000")), []);
  assert.deepEqual(matches(laptops, parse("?max=0")), []);
  assert.deepEqual(parse("?brand=Dell&brand=Dell").brand, ["Dell"]);
});

test("sort and reset preserve the source order and available inventory", () => {
  const copy = [...laptops];
  const sorted = matches(laptops, parse("?sort=asc"));
  assert.ok(sorted.every((item, i) => !i || sorted[i - 1].price <= item.price));
  assert.deepEqual(matches(laptops, defaults), copy);
  assert.deepEqual(matches([], defaults), []);
});
