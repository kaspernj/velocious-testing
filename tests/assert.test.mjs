import assert from "node:assert/strict"
import test from "node:test"

import {assert as assertTruthy} from "../src/index.js"

test("assert accepts truthy values without throwing", () => {
  assertTruthy("value")
  assertTruthy(1)
  assertTruthy({id: 1})
  assertTruthy([0])
})

test("assert throws the default message on every falsy value", () => {
  for (const falsy of [false, 0, -0, "", null, undefined, Number.NaN]) {
    assert.throws(() => assertTruthy(falsy), {message: "Assertion failed."})
  }
})

test("assert throws the provided string message", () => {
  assert.throws(() => assertTruthy(false, "custom failure"), {message: "custom failure"})
})

test("assert rethrows an Error passed as the message", () => {
  const error = new Error("provided error")

  assert.throws(() => assertTruthy(undefined, error), (caught) => caught === error)
})