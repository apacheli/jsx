# @apacheli/jsx

A very fast JSX implementation for server-side rendering (SSR).

```js
import { render } from "@apacheli/jsx";

console.log(render(<p>Hello, World!</p>));

console.log(render(Bun.markdown.react("Hello, World!")));
```

## Benchmark

```sh
$ bun bench
[24.37ms] preact-render-to-string (renderToStaticMarkup)
[247.15ms] react-dom/server (renderToStaticMarkup)
[11.41ms] @apacheli/jsx
```

At least **2.12x** faster than Preact and **20x** than React.

> [!WARNING]
> This library is designed ONLY for performance. It is not drop-in replacement
> for React/Preact.

## How to Use

Install using Bun:

```sh
$ bun install https://github.com/apacheli/jsx
```

Add to `tsconfig.json`:

```json
{
  "compilerOptions": {
    "jsxImportSource": "@apacheli/jsx"
  }
}
```

## Some Quirks

### The `Raw` Element

There is no `dangerouslySetInnerHTML`. Use `Raw` instead.

```js
import { Raw } from "@apacheli/jsx";

const text = JSON.stringify({ test: "<script>alert('hello world')</script>" });

const e = (
  <span>
    <Raw>{text}</Raw>
  </span>
);
```

`Raw` only factors itself and a depth of two for children elements.

```js
console.log(
  render(
    <span>
      <Raw>{["<this 'text' is raw>", ["<this 'text' will get escaped>"]]}</Raw>
    </span>,
  ),
);
console.log(
  render(
    <span>
      <Raw>
        Stuff {"<like 'this'>"} can work, but {["<'this' does not work>"]}.
      </Raw>
    </span>,
  ),
);
```
