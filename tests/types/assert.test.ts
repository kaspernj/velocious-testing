import {assert} from "../../build/index.js"

const maybeScenario = Math.random() > 0.5 ? {kind: "release"} : undefined
assert(maybeScenario)
const scenarioKind: string = maybeScenario.kind

const unknownValue = Math.random() > 0.5 ? "text" : 42
assert(typeof unknownValue === "string")
const text: string = unknownValue

const unknownList = Math.random() > 0.5 ? [1, 2, 3] : undefined
assert(Array.isArray(unknownList))
const itemCount: number = unknownList.length

assert(text, "message")
assert(itemCount > 0, new Error("positive count"))