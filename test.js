import { Raw, render } from "./jsx-runtime.js";

console.log(
  render(
    <p className="a" htmlFor="b">
      Hello, World!
    </p>,
  ),
);

console.log(
  render(
    <span>
      <Raw>{JSON.stringify({ test: "<script>alert('hello world')</script>" })}</Raw>
    </span>,
  ),
);
console.log(
  render(
    <span>
      <Raw>
        this is <b>bold</b> text {"<b>bold</b>"}
      </Raw>
    </span>,
  ),
);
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

console.log(render(<link>https://www.rssboard.org/</link>));

console.log(render(Bun.markdown.react("Hello, World!")));
