import { describe, expect, it } from "vitest";
import en from "./dictionaries/en.json";
import uz from "./dictionaries/uz.json";

type Leaf = [path: string, value: unknown];

/** Flattens a JSON value into [path, leaf] pairs; arrays contribute their length too. */
function leaves(value: unknown, path = ""): Leaf[] {
  if (Array.isArray(value)) {
    return [[`${path}.length`, value.length], ...value.flatMap((item, index) => leaves(item, `${path}[${index}]`))];
  }
  if (value !== null && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) => leaves(child, path ? `${path}.${key}` : key));
  }
  return [[path, value]];
}

const shape = (dict: unknown) =>
  leaves(dict).map(([path, value]) => `${path}: ${typeof value === "number" ? value : typeof value}`);
const emptyPaths = (dict: unknown) =>
  leaves(dict)
    .filter(([, value]) => value === "")
    .map(([path]) => path);

describe("dictionaries", () => {
  it("have identical structure in every locale", () => {
    expect(shape(uz)).toEqual(shape(en));
  });

  it("leave the same strings intentionally empty", () => {
    expect(emptyPaths(uz)).toEqual(emptyPaths(en));
  });
});
