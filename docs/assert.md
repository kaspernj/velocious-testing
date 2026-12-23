# Assertion narrowing

`assert(value, message?)` throws when `value` is falsy and narrows its type for
the type checker. It is the browser/Metro-safe replacement for the
`node:assert/strict` `assert` used as a type guard, so checked JavaScript and
TypeScript consumers can drop the Node built-in without losing type narrowing.

```js
import {assert} from "@velocious/testing"

assert(typeof value === "string") // value is now string
assert(Array.isArray(items)) // items is now an array
assert(record) // record is no longer undefined or null
```

The declaration is `assert(value: unknown, message?: string | Error): asserts
value`. A falsy value throws the supplied `Error`, the supplied string wrapped in
an `Error`, or `Assertion failed.` when no message is given. The function carries
no Node built-in dependency and is part of the browser/Metro-safe root export.