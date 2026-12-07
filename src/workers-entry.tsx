// Plain Vite client entry for the Cloudflare Workers build.
// Legacy SolidStart entries (entry-client.tsx / entry-server.tsx / app.tsx) are
// intentionally left in place; they are not referenced by this build.
import { Route, Router } from "@solidjs/router";
import { Suspense } from "solid-js";
import { render } from "solid-js/web";

import "./app.css";
import Home from "./routes/index";
import NotFound from "./routes/[...404]";

function App() {
  return (
    <Router root={(props) => <Suspense>{props.children}</Suspense>}>
      <Route path="/" component={Home} />
      <Route path="*404" component={NotFound} />
    </Router>
  );
}

render(() => <App />, document.getElementById("root")!);
