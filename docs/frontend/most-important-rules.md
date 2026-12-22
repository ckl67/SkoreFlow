<!-- cspell:ignore  Boite  branchons  emboitée  Flexbox Haut Limites jamais écrasé    -->

# GO, React and Javascript most important rules

## vite and nginx

Here is a short, easy-to-remember summary in English:

- vite – Dev server that runs your source code directly with hot reload (HMR) while you code.

- vite build – Compiles and bundles your app into static files (dist/), baking in VITE_* variables at build time. It exits when done; it is not a server.

- vite preview – Lightweight local server that serves the already-built dist/ folder so you can test the production build before deploying.

- nginx – Production web server and reverse proxy that serves dist/ to users while handling HTTPS, caching, security headers, and routing to your backend/microservice.

In short: vite for coding, vite build to package, vite preview to sanity-check locally, and nginx to serve in production.

## curl

Both are equivalent
but
--data-urlencode becomes particularly useful whenever your value contains a space, an &, an accent or a shell variable.

```shell
curl -H "Authorization: Bearer $TOKEN_CONDUCTOR2" http://localhost:8080/api/${API_VERSION}/orchestras?name=jazz | jq

curl -sG -H "Authorization: Bearer $TOKEN_CONDUCTOR2" \
"http://localhost:8080/api/${API_VERSION}/orchestras" \
--data-urlencode "name=jazz" | jq
```

## Logger

```go
logger.Orchestra.Info("(Controller GetOrchestrasPage) form = %+v", form)
```

- %v : displays the values of the structure.
- %+v : displays the values alongside the field names.
- %#v : displays the full Go representation, including the type name and field names.

Example

```go
type GetOrchestrasPageRequest struct {
    Page  int    `form:"page"`
    Limit int    `form:"limit"`
    Name  string `form:"name"`
}

// With  %+v :
form = {Page:2 Limit:20 Name:Orchestra}

```

## React Hook rule

React has one fundamental rule: **hooks must always be called in the same order every time the component is rendered.**
Example in file : `ComposersItem.tsx`

The line below is not authorized !

```tsx
const pictureURL = composer.picture ? useComposersPicture(composer.id) : '';
```

We will include the logic in the hook

```tsx
const pictureURL = useComposersPicture(composer.id, Boolean(composer.picture));
```

## Internal browser

1. Use the built-in "Simple Browser" command

Instead of simply clicking (or Ctrl+clicking), you can use VS Code’s built-in command:

Press Ctrl + Shift + P (or Cmd + Shift + P on a Mac) to open the command palette.

Type and select: Simple Browser: Show (or Simple Browser: Open).

Enter the local URL (e.g. `http://localhost:5173` or the path to your file).

## Function

To remember in JavaScript / TypeScript:

- onEdit: a reference to the function.
- onEdit(): execution of the function.
-

## Connection

Two approach to connect a onClick

- via arrow function
- via function reference

### Inline Arrow Function

An anonymous arrow function written directly inside the JSX prop.

```typescript

    onClick={(event) => {
          event.stopPropagation();
          onSelect(annotation.id);
        }}
```

### Function Reference

Passing a pre-defined function reference (by its name, without parentheses) directly to the event handler.

```typescript
<div
  onClick = { handleLayerClick };
/>
```

In this expression, _Nous branchons_ we link the ‘mouse click’= `onClick` event to the expression of the handleLayerClick function

The `onClick` is attached: To the global background container `<div`

```typescript
const handleLayerClick = (event: MouseEvent<HTMLDivElement>) => {
  if (suppressNextClick.current) {
    handleSuppressNextClick();
    return;
  }
  onSelect('');
  if (activeTool !== 'text') return;

  const rect = event.currentTarget.getBoundingClientRect();
  const viewportX = event.clientX - rect.left;
  const viewportY = event.clientY - rect.top;
  const [pdfX, pdfY] = viewport.convertToPdfPoint(viewportX, viewportY);

  setTextInput({
    pdfX,
    pdfY,
    viewportX,
    viewportY,
  });
};
```

## Coordinate

### pdf

```typescript
    if (annotation.type === 'rectangle') {
      // In the PDF coordinate system, the point (0,0) is at the bottom left of the page.
      const geom = annotation.geometry;
      const x1 = geom.x1 ?? 0;
      const y1 = geom.y1 ?? 0;
      const width = geom.width ?? 0;
      const height = geom.height ?? 0;
```

PDF coordinates (x1, y1, width, height):
These are the units, relating to the native format of the PDF page.
The stored variable - zoom-independent !

### pixel

```typescript
const [x2Screen, y2Screen] = viewport.convertToViewportPoint(x2, y2);
```

The conversion (viewport.convertToViewportPoint):
Takes the PDF coordinates and converts them into actual pixels on your screen, taking the current zoom level (scale) into account.

The rectangle trap (the corners):
In the PDF system, the origin (0,0) is at the bottom left.
Consequently, y1 (starting point) is the top of the rectangle
So:

- Top-left corner (Haut, Gauche) = (x1, y1)
- Bottom-right corner (Bas, Droit) = (x1 + width, y1 - height)

## React Hook

Many developers mistakenly associate hooks with `useEffect`.
In reality, the official definition of a custom hook in React is very simple:

- Its name must begin with the ‘use’ prefix _(this tells React and ESLint to follow the hook rules)_

- It must call at least one native React hook (such as useState, useContext, useRef, etc.).

In useAnnotations we uses only useState (twice). That’s enough to make it a hook. useEffect has to be to use it we need to synchronize code with external events (such as a mouse move or an API loading). If there are no side effects, there’s no need for useEffect!

## spread operator (...)

### Definition

In JavaScript, the three dots (...) represent the spread operator.

[...current, annotation] means: ‘Create a brand-new array containing all the elements of the current array, and add the new annotation at the end.’

In JavaScript, and particularly with React, we should never modify the existing state directly (the state is said to be immutable).

If you were to use `current.push(annotation)`, you would modify the original array in place. BUT React would not detect this change and would not update the screen.

The ... operator is used to copy elements:

- current: represents your existing array (e.g. ['A', 'B']).
- ...current: ‘unpacks’ the elements into the new array (e.g. 'A', 'B').
- [...current, annotation]: creates a new array combining the old and new elements (e.g. ['A', 'B', 'C']).

## React Design rules

Anything that represents data whose change must trigger an update to the interface is a "state" triggering render

Or expressed in another way

If the data needs to be retained by React and any change to it must trigger a re-render, then it must be stored in state.

## React Core Concept: Effects vs. Renders in React

### Variables

In a useEffect example in `useComposers` hook, if we set `let totalPages = 0;` as variable, it is reset every time the component is rendered. The value assigned in `useEffect` is lost once the effect ends.

SO WE need to convert it to a React state (`useState`):

### Rules of rendering

If there should be one rule to understand, it would will this one !
A useEffect hook on its own NEVER TRIGGERS A RENDER.

If a useEffect performs background operations (e.g., data fetching, logging, storage sync, analytics) **WITHOUT** invoking a **setState**
👉 React will NEVER trigger a re-render — even if the dependency array value changes 1,000 times!

🧠 Why? The Fundamental Mechanics

What actually triggers a React render:

- State Updates: Direct calls to a state updater (setState).
- Prop Changes: Parent re-renders passing updated props.
- Context Updates: Changes in consumed React Context.
- Explicit Overrides: Calling forceUpdate().

useEffect plays ZERO role in initiating this process.
The true role of the dependency array ([page]):

```ts
  useEffect(() => {
    async function loadScores() {
      ...
    }

    loadScores();
  }, [page]);
  return {
    scores,
    isLoading,
    error,
    totalPages,
  };
  }

```

The [page] dependency array DOES NOT mean "render when page changes".

It strictly means: "AFTER a render has already occurred (because page was mutated via setPage), execute this side effect **if page differs from the previous render.**"

- Effects are passive subscribers to renders, not render producers.
- setState is the sole engine of re-renders.

### Important

useEffect is as a post-render reaction, not as something that directly triggers the render.

🖱 onClick
↓
📦 setPage(...)
↓
🔄 Render ScoresPage
↓
🔹 useScores(page)
↓
⚡ useEffect [page]
↓
⏳ await getScoresPage(...)
↓
📦 setScores(...)
📦 setTotalPages(...)
📦 setIsLoading(false)
↓
🔄 Render ScoresPage

IMPORTANT : The declaration of useState line does not trigger rendering;
`const [page, setPage] = useState<number>(1);`
--> will not render !!

### Routes

It is the route (/scores) that triggers the first render.
👉 The routing event initiates the rendering phase (Mounting).

- Navigation (/scores)
  - The user navigates to the route /scores.
  - React Router identifies the match `{ path: '/scores', element: <ScoresPage/> }`.
  - React Router instructs React to mount and execute the <ScoresPage/> component.
  - 👉 This routing event initiates the **rendering phase** (Mounting).

- What happens after during the rendering process
  - Once React starts executing the ScoresPage() function is called :
  - `const [page, setPage] = useState<number>(1);`
    - React initializes the component’s internal state with the value 1.
    - The useState line does not trigger rendering;
    - it runs within the rendering process that is already underway, and just reserve memory space.

## Integrating PDF.js with React

### Goal

### State Initialization (useState)

```TypeScript
const [pages, setPages] = useState<pdfjsLib.PDFPageProxy[]>([]);
```

A PDFPageProxy object represents an individual page of a PDF document
extracted using PDF.js.
It does not directly contain an HTML image, but provides methods
for interacting with that page:

- page.getViewport({ scale: 1.0 }):
  - calculates the size and dimensions of the page.
- page.render({ canvasContext, viewport }):
  - renders the page onto an HTML `<canvas>` element.
- page.getTextContent():
  - extracts the plain text from the page for searching or selection.

TypeScript Generics: indicates that this property will contain an array ([]) of objects of type PDFPageProxy (provided by the PDF.js library).

Calling setPages triggers a component re-render once PDF pages are loaded and ready to be displayed.

Managing Asynchronous Canvas Rendering (useRef + useCallback)

The Problem: PDF.js renders pages asynchronously onto HTML <canvas> elements. Rapid UI updates (window resizing, route changes, or page switching) cause React to unmount canvas nodes before PDF.js finishes drawing, leading to memory leaks and the error:

`Error: Canvas rendering page already in progress`

The Solution:

### useRef(renderTasks)

```TypeScript
  const renderTasks = useRef<Set<pdfjsLib.RenderTask>>(new Set());
```

useRef(renderTasks): Acts as a silent, mutable registry holding active pdfjsLib.RenderTask objects without triggering unnecessary React re-renders.

renderTasks useRef: Allows to keep a set of tasks in memory without triggering a React re-render. Every time a task is added or removed.
Set: A JavaScript collection of unique elements, ideal for adding (.add()) or removing (.delete()) active tasks.

### useCallback

```TypeScript
const onRenderTask = useCallback((task: pdfjsLib.RenderTask) => {
renderTasks.current.add(task);
}, []);
```

useCallback: Memoizes onRenderTask so child components receive a stable function reference across renders.

### Cleanup Lifecycle

During component unmounting or dependency changes, the cleanup function iterates through renderTasks.current and calls .cancel() on every pending task to abort canvas operations cleanly.

### Summary

What exactly does `onRenderTask` capture?

```typescript

        {page && (
          <ScoreViewerItem
            key={page.pageNumber}
            page={page}
            pageNumber={page.pageNumber}
            width={containerWidth}
            zoom={zoom}
            onRenderTask={onRenderTask}
          />
        )}
```

`onRenderTask` does NOT capture clicks on the Prev, Next or Zoom buttons.

This function serves as a top-down communication channel:

- You click on `nextPage`.
  - React updates `currentPage` → this triggers a React re-render.

- The child component `<ScoreViewerItem/>` runs with the new page.
  - Inside `<ScoreViewerItem/>`, the PDF.js library begins rendering the score onto an HTML `<canvas>` and generates a task:
    `const task = page.render(...)`.
- <ScoreViewerItem/> calls onRenderTask(task) to return the task to ScoreViewer so that it is stored in renderTasks.current.

👉 In summary:
onRenderTask only records ongoing Canvas drawing tasks.
It allows you to cancel pending drawings if you press Next or Zoom again whilst the previous page has not finished loading.

Why is this approach NOT applied to all React renders (such as ScoresPage)?

In ScoresPage, you have a simple standard React component (HTML / JSX). React already handles cancellation automatically (Virtual DOM)
React’s virtual DOM is ultra-fast and synchronous in memory: you don’t have to manage anything manually.

Why It is needed with PDF.js

PDF.js is an external graphics engine (Imperative Canvas API)
A `<canvas>` does not have a virtual DOM. When PDF.js renders a score:
It sends thousands of direct graphics instructions to the CPU/GPU.
Unless you explicitly call `task.cancel()`, it will continue rendering in the background even if the React component has disappeared from the screen,
which causes the browser to crash or throws errors.

### Key Architectural Takeaway

Connecting imperative DOM/Canvas libraries (like PDF.js) with React's declarative state model requires decoupling the render pipeline from side effects. Using useRef for side-effect registries and .cancel() inside useEffect cleanup functions is the standard industry pattern to ensure crash-free, high-performance rendering.

## Path

It is recommended to use an absolute path for resources in the ‘public/’ directory:

```javascript
src = '/images/linear-300x64.png'; // ✅ With / at the beginning
```

## JavaScript Equality Operators: `==` vs `===`

### Core Difference

- **`==` (Loose / Abstract Equality):** Compares values **after performing type conversion** (coercion) if the types differ.
- **`===` (Strict Equality):** Compares **both value and type** without converting anything.

### Comparison Matrix & Examples

| Comparison           | Result  | Why?                                                      |
| :------------------- | :------ | :-------------------------------------------------------- |
| `5 === 5`            | `true`  | Same type (number), same value.                           |
| `5 === '5'`          | `false` | Different types (`number` vs `string`).                   |
| `5 == '5'`           | `true`  | String `'5'` is converted to number `5` before comparing. |
| `0 == false`         | `true`  | `false` is coerced to `0`.                                |
| `0 === false`        | `false` | Different types (`number` vs `boolean`).                  |
| `null == undefined`  | `true`  | Special rule: they loosely equal each other.              |
| `null === undefined` | `false` | Different types.                                          |

### Why `page === 1` is Best Practice in React

In React and TypeScript, state values often come as numbers or strings.

Using strict equality (`page === 1`) protects your UI logic from unexpected bugs:

```typescript
// If page is accidentally stored as a string "1":
page === 1; // false (Prevents unwanted logic branches)
page == 1; // true  (Hides the underlying type bug)
```

## Arrow function

### Principle

Arrow Functions `() => {return x }` or `() => x` or `() => (x)`

Introduced in ES6, **arrow functions** provide a concise syntax for writing anonymous functions in JavaScript.

### Syntax Comparison

```javascript
// Standard function
function add(a, b) {
  return a + b;
}

// Arrow function (explicit return)
const add = (a, b) => {
  return a + b;
};

// Arrow function (implicit return - single expression)
// const add = (a, b) => (a + b);
// or
const add = (a, b) => a + b;
add(2, 5); //=7
```

```javascript
//On a single line (no need for brackets):
const renderItem = (score) => <ScoreItem score={score} />;

// Across several lines (brackets come in very handy):
const renderItem = (score) => (
  <div className="card">
    <h2>{score.name}</h2>
    <ScoreItem score={score} />
  </div>
);
```

- renderItem is an Arrow function assigned to a constant
  or more generally **renderItem is a function expression.**

## JavaScript Closures & Returning Object Methods

A function in JavaScript can **only return a single value**.
When a function seems to provide multiple actions, it is actually returning **one single Object** that wraps multiple functions (methods) inside it.

```javascript
// The function returns ONE object (a "toolbox")
return {
  connect() { ... },   // Method 1
  disconnect() { ... } // Method 2
};
```

### What is a Closure?

A closure happens when an inner function "remembers" and keeps access to variables from its parent (outer) function, even after the parent function has finished executing.

- Without Closures: Local variables are destroyed as soon as the function finishes.
- With Closures: The returned inner methods carry the outer variables with them in memory.

### Classical function Example

A classic example: A function that returns a single value

```JavaScript
function calculatePriceInclTax(prixHT) {
const tva = 0.20;
return prixHT * (1 + tva); // <--- Returns a SINGLE number
}

const prixFinal = calculatePriceInclTax(100); // prixFinal= 120
```

### Closure Practical Example

This classic example demonstrates how a single returned object uses a closure to maintain state.

```javascript
function createCounter() {
  let count = 0; // Private state variable captured by the closure

  // Returns ONE object containing two methods
  return {
    increment() {
      count++;
      console.log('Count:', count);
    },
    decrement() {
      count--;
      console.log('Count:', count);
    },
    // a method that displays the value
    current() {
      console.log('Current count:', count);
    },
    // Or (even more convenient) a method that RETURNS the value
    getCount() {
      return count;
    },
  };
}

// 1. Call the function: it returns ONE object : toolbox
const myCounter = createCounter();

// 2. Use the methods attached to that object:
myCounter.increment(); // Count: 1
myCounter.increment(); // Count: 2
myCounter.decrement(); // Count: 1
myCounter.current(); // Current count: 1
const value = myCounter.getCount(); // value = 1
```

A closure is: **A function + Its scope (its variables)**
It is not what the return : **it is what the returned function retains in memory.**

## React Hook : useState

useState is a React Hook that lets you add a state variable to your component.

`const [state, setState] = useState(initialState)`

Call useState at the top level of your component to declare one or more state variables.

```ts
import { useState } from 'react';

function MyComponent() {
  const [age, setAge] = useState(42);
  const [name, setName] = useState('Taylor');
  // ...
```

The convention is to name state variables like [something, setSomething] using array destructuring.

useState returns an array with exactly two items:

- The current state of this state variable, initially set to the initial state you provided.
- The set function that lets you change it to any other value in response to interaction.

To update what’s on the screen, call the set function with some next state:

```ts
function handleClick() {
  setName('Robin');
}
```

React will store the next state, render your component again with the new values, and update the UI.

With React’s setPage accepts two types of arguments:

- Direct form:

```TypeScript
//You pass it the new value, calculated from the page variable, directly.
setPage(page + 1)
```

- Functional form (with a callback):
  It is React itself that will call this function when the update takes place and pass the current/previous value of the state variable to it as an argument.

```TypeScript
//Instead of passing a value, you provide React with a function.
setPage((prev) => prev + 1)

```

## React Hook : useEffect

useEffect is a React Hook that lets you synchronize a component with an external system.

### The golden rule

React was designed with a very simple rule for useEffect,useLayoutEffect function
It interpret the **return statement of the function as a clean-up instruction**
if your setup function returns a function, React stores that function in its memory.

React does NOT execute the **return** straight away. It stores it, thinking:
_“OK, the developer has given me a clean-up function. I’ll keep it safe and execute it later, when the current connection is no longer needed.”_

### setting

useEffect takes two arguments: `useEffect(function, [dependencies])`

- The function to be executed
  - This is the code you want to run. React executes it after updating the screen.
- The array of dependencies [count]
  - This is the list of variables to watch:
    - [count]: “Run this effect only if count has changed.”
    - [] (empty array): “Run this effect ONCE, when the component loads (like an application start-up).”
    - No array at all: “Execute this effect EVERY time the component is re-rendered." (To be avoided 99 per cent of the time).

### cleanup

Try to write every Effect as an independent process and think about a single setup/cleanup cycle at a time. It shouldn’t matter whether your component is mounting, updating, or unmounting. When your cleanup logic correctly “mirrors” the setup logic, your Effect is resilient to running setup and cleanup as often as needed.

### Example

```ts
useEffect(() => {
  const connection = createConnection(serverUrl, roomId);
  connection.connect();
  return () => {
    connection.disconnect();
  };
}, [roomId, serverUrl]);
```

- useEffect(...) returns undefined
  - you cannot write x = useEffect(...)
- setup is an arrow function.
  - React executes setup() when the component is mounted or when "roomId" / "serverUrl" changes.
  - At that point, setup() establishes the connection and calls connection.connect().
  - If your `setup` function returns a function, React stores that function in its memory.
    - return () => { connection.disconnect(); };

### Process

- Step 1: You open the “general” chat room
  - React calls setup().
  - A connection to “general” is established: connection.connect().
  - setup() completes and returns a small function () => connection.disconnect() to React.
  - React keeps this in reserve.
- Step 2: You click on the menu and select “travel”
  - Before the user can be connected to the “travel” chat room, the “general” chat room must be closed.
  - React knows that the dependencies have changed (“general” → “travel”). It will therefore perform two consecutive actions:
    - First, it takes the function it had kept in reserve in Step 1 and executes it:
    - → connection.disconnect() is called (disconnecting from “general”).
    - Next, it re-executes setup() for the new chat room:
      - → A new connection is created to “travel”, and React keeps the new clean-up function in reserve.

## JavaScript try...catch...finally & Execution Flow

### Role of finally

The `finally` block **always executes**, regardless of whether the `try` succeeded or an error was caught in `catch`.

It is primary used for **cleanup code** (e.g., hiding loading spinners, closing network connections, or releasing file handles) to prevent memory leaks and stuck state UI.

```javascript
try {
  setIsLoading(true);
  const data = await fetchData();
  setData(data);
} catch (err) {
  setError('Failed to load data');
} finally {
  // Guaranteed to run in ALL cases (success or error)
  setIsLoading(false);
}
```

### Interaction with return Statements

Execution Order

If a return statement is reached inside try or catch, JavaScript pauses the return, executes the finally block, and then completes the function exit.

```javascript
function getData() {
  try {
    return 'Data';
  } finally {
    console.log('Cleanup complete!'); // Runs BEFORE the function returns "Data"
  }
}
```

⚠️ Pitfall: Never return inside finally

```javascript
// BAD PRACTICE
function badExample() {
  try {
    throw new Error('Something broke!');
  } finally {
    return 'All good!'; // ❌ Silence/overwrites the caught error completely!
  }
}
```

## JavaScript `.map()` in React

### Core Concept

The `.map()` method creates a **new array** populated with the results of calling a provided function on **every element** in the calling array.
In React, it is the standard way to transform an array of data objects into an array of UI components (JSX elements).

### Syntax & Breakdown

```javascript
{
  !isLoading && !error && (
    <ul>
      {scores.map((score) => (
        <ScoreItem
          key={score.id}
          score={score}
          onSelect={() => navigate(`/scores/${score.id}`)}
        />
      ))}
    </ul>
  );
}
```

### Key Elements

- scores: The source array (e.g., ScorePublicResponse[]).
- (score) => (...): The callback function executed for each item in the array.
- key={score.id}: Mandatory in React lists. Helps React identify which items have changed, been added, or removed for efficient DOM re-rendering.
- Implicit Return () => (...): Using parentheses () instead of curly braces {} implicitly returns the JSX element without needing the return keyword.

### How React Renders It

Given an array of 3 scores:

```javascript
// Input Data
[
  { id: 101, name: 'Symphony No. 5' },
  { id: 102, name: 'Moonlight Sonata' },
];

// .map() transforms it behind the scenes into: Resulting JSX Array
[
  <ScoreItem
    key="{101}"
    score="{...}"
  />,
  <ScoreItem
    key="{102}"
    score="{...}"
  />,
];
```

## React Router `useParams`

### Concept

`useParams` is a hook from React Router that returns an object of key/value pairs of dynamic params from the current URL that were matched by the `<Route path>`.

### Example Flow

1. Route definition: `/scores/:id`
2. Current URL: `/scores/42`
3. `useParams()` output: `{ id: "42" }`

Curly brackets < ... > are used to pass a type to a TypeScript function (known as a generic function).

```typescript
// Destructure 'id' from params and types it as string in TypeScript
// With : useParams<{ id: string }>()
// We are telling useParams: “that we will return an object with an id property of type string”.
// will return { id: "42" }
const params = useParams<{ id: string }>();
const id = params.id;

// or in 1 line
const { id } = useParams<{ id: string }>();

// Converts string "42" to number 42 for API calls/hooks
const scoreId = Number(id);
```

## Handling Async PDF Render Tasks in React

### Purpose

`renderTasks.current.add(task)` registers active PDF.js `RenderTask` instances inside a `useRef<Set<RenderTask>>`.

### Workflow

1. **Registration:** `<PdfPage />` starts rendering and notifies `<PdfViewer />` via `onRenderTask(task)`.
2. **Cancellation:** When the component unmounts or `fileURL` updates, `usePdfLoader` iterates over `renderTasks` and calls `.cancel()` on each.

### Benefits

- Prevents race conditions when re-rendering pages on window resize.
- Eliminates memory leaks and console errors (`Rendering cancelled`) on unmount.

## Hooks and Components?

- A React Component: This is a function that takes props and returns JSX (virtual HTML). Its sole purpose is to describe what should be displayed on screen.

- A Custom Hook: This is a function that begins with `use...` and manages state and `useEffect`. It does NOT return JSX, but rather data or references.

## Hook

90 per cent of custom hooks that read data from a server (API) follow exactly the same basic structure:

```javascript
export function useScore(id: number) {
  const [score, setScore] = useState<GetScoreResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id || Number.isNaN(id)) return;
    let cancelled = false;
    async function load() {
      try {
        // React immediately applies the pending changes (isLoading = true and error = null)
        // and performs the first re-render (to display the spinner, for example).
        setIsLoading(true);
        setError(null);
        // ! The server will for example take example, 300 milliseconds to respond.
        // But React will not block and continue on a other place
        const res = await getScore(id);
        // Once res got a answer
        // We will update the state ONLY if the component is still mounted
        if (!cancelled) {
          // This will render with the new score
          // "Hey React! The asynchronous request that ran for 300 ms has just finished!
          // Here’s the result, res.
          // Add it to the score state and trigger a new re-render so that
          // the screen finally displays the sheet music!"
          setScore(res);
        }
      } catch (error) {
        if (!cancelled) {
          logger.error('score', '[useScore] Failed to load scoreId:', id, 'err:', error);
          setError('Unable to load the partition information.');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    load();

    // Clean-up function: executed if the ID changes or if the component is unmounted
    return () => {
      cancelled = true;
    };
  }, [id]);

  return { score, isLoading, error };
}


```

1. Three states: [data, setData] | [isLoading, setIsLoading] | [error, setError]
2. A useEffect: Triggered by the dependency (e.g. [id] or [page])
3. A function: async function load() { ... await ... setData(res) }
4. A return value: { data, isLoading, error }

## Tailwind

see document [Tailwind](./tailwind.md)

## Principle of React Context

React Context allows you to pass variables and functions to other components without having to manually pass them via props through every level of the component tree (prop drilling).
The prop value of the <DevContext.Provider> acts as the communication bridge (or ‘toolkit’) that you make available to all child components within your DevProvider.
Take care about the role of `value`

### Usage in the App Tree

```javascript
<DevProvider>
  {/* All children here can access the context */}
  <App />
</DevProvider>
```

### DevProvider.tsx

#### Contract Definition

Defines what data and functions the context will expose.

```javascript
export type DevContextType = {
  lastRegisteredUser: DevUser | null;
  setLastRegisteredUser: (user: DevUser) => void;
};
```

#### Context Creation

Initializes the React Context object.

```javascript
export const DevContext = (createContext < DevContextType) | (null > null);
// Will return DevContextType when consumed inside a Provider, or null by default
```

#### Provider Component

Shares the values down to child components.

```javascript

export function DevProvider({ children }: Props) {

// State management and helper functions here...
 ...

return (
  <DevContext.Provider
    value={{
        lastRegisteredUser,
        setLastRegisteredUser,
      }} >
    {children}
  </DevContext.Provider>
 );
}
```

- <DevContext.Provider>:
  - A built-in React component that wraps your app/children to make values available.
  - `value`: A reserved React prop name required by the Provider component to inject data/functions into the context.

#### Consuming the Context

In any child component, we can consume the context, using the `useContext` hook:

```javascript
const context = useContext(DevContext);
```

## PDF.js & React Integration

### Overview

PDFPageProxy Class
The PDFPageProxy class in PDF.js represents a PDF page in the worker thread and allows you to manipulate, render, or extract data from a specific page.

Key Properties

- pageNumber: Page number (starting from 1).
- rotate: Current rotation angle of the page (in degrees: 0, 90, 180, 270).
- view: Array defining the viewport rectangle [xMin, yMin, xMax, yMax].
- userUnit: Value of the page’s user unit.
- ..
  Main Methods
- getViewport(params): Returns a PageViewport object required for rendering or scaling calculations.
- render(params): Starts rendering the page on a canvas context (CanvasRenderingContext2D) or via a render task (RenderTask).
- getTextContent(params): Extracts the structured text from the page (returns a Promise).
- getAnnotations(params): Retrieves the page’s annotations (links, forms, comments).
- getOperatorList(params): Obtains the list of drawing operators for the page.
- cleanup(resetStats): Frees up the memory resources associated with the page.
- ...

### Principle of the Display of a Specific Score

From the initial routing (/scores/:id), the execution flow follows a clear hierarchy:

- ScoreSinglePage: Loads the data and the file URL (fileURL).
- ScoreViewer: Manages the overall interface logic (zoom, navigation between PDF pages, container dimensions) and retrieves the page’s proxy object via a dedicated hook (usePDFLoader).
- ScoreViewerItem: Isolates the rendering of a specific page and delegates all the technical complexity to a custom hook: useScorePageRenderer.

Inside useScorePageRenderer & The Canvas Sequencing

Because a React component renders before the HTML elements physically exist in the browser, rendering a PDF onto a canvas requires a specific timing mechanism:

```typescript
export function useScorePageRenderer({
  pdfPage,
  width,
  zoom,
  onRenderTask,
}: UseScorePageRendererOptions) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [viewport, setViewport] = useState<pdfjsLib.PageViewport | null>(null);
```

- useRef: Creates a reference "box" (canvasRef) which is initially empty (null).
- The Render Phase: React reads the JSX, creates the <canvas ref={canvasRef} /> element in the virtual DOM, and then paints it into the real HTML page.
- Automatic Binding: Once the real HTML canvas is created in the browser, React automatically puts it inside the box: canvasRef.current = <actual_canvas_element>.

```typescript
  return (
    <div
      className="relative mx-auto shrink-0"
      style={{
        width: viewport?.width,
        height: viewport?.height,
      }}
    >
      <canvas ref={canvasRef} />

      {viewport && (
        <AnnotationEditor
          viewport={viewport}
          pageNumber={pageNumber}
        />
      )}
    </div>
  );
}
```

The Key Timing Principle (useEffect):

In React, code placed inside a useEffect only runs after the HTML has been fully created and displayed on the page.

The Result: When the line const canvas = canvasRef.current; runs inside the useEffect, the box is no longer empty.
It contains the real HTML canvas, allowing PDF.js to draw the PDF onto it successfully!

## Click propagation

The analogy of nested boxes (Boite emboitée)

We have Russian dolls stacked one inside the other:
A large box (the background of your page / the PDF container).
Inside, a small box (the annotation, for example : red circle).

When we click on the small box (the annotation), where are you actually clicking?
Physically, you’re clicking on the small box… but you’re also clicking on the large box directly underneath it!

This is exactly what the browser does. When you click on an element, the click triggers a process called event bubbling:

- The click is first executed on the most specific element (the small box / the annotation).
- Then, it automatically ‘bubbles up’ to its parent (the large box / the background).
- And so on, all the way to the root of the page.

The problem this causes for selection/deselection

If you don’t use stopPropagation(), here’s what happens when you click on an annotation:

- Your code on the annotation runs: “Select this annotation!” ✅
- The click ‘travels’ back up to the page background.
- The code on the page background runs: “Clicked in the middle of nowhere? Then deselect everything!” ❌

Result: Your annotation is selected, then instantly deselected in a fraction of a second.
It feels as though the click isn’t working.

What is stopPropagation() for?

stopPropagation() (which can be translated as ‘Stop propagation’) is a ‘Stop’ sign that you give to the browser.

When you write:

```TypeScript

onClick={(e) => {
e.stopPropagation(); // ‘Stop right there! Don’t pass the event any further up!”
onSelect(annotation.id);
}}
```

You’re telling the browser:

“The click has just occurred on the annotation. Handle this action, and don’t let this click propagate back to the bottom of the page.”
As a result, the bottom of the page never receives the click, it doesn’t go into a panic, and your annotation remains happily selected!

## useState vs useRef

The main and crucial difference compared to useState is this:

- useState(value):
  - When you change the value, React re-renders the entire component to update the user interface.

- useRef(value):
  - When you change the value (via .current), React does not re-render at all.
  - This is completely invisible to the user interface.
  - The value changes in the cache, ‘behind the scenes’ without rerender !

Important

In React, as soon as a user clicks, changes a tool, moves a window or modifies any `useState`, the entire component is re-executed (it ‘re-renders’).
If we have used a variable boolean
Every time the component is re-run, the line `let suppressNextClick = false` is re-read, and your variable is reset to `false`.

useRef

- Retains its value from one re-render to the next (the ‘true’ value is not cleared).
- Does not reset the variable to zero every time the function is re-run.
- Remains isolated within this component (if you have two tabbed windows, each has its own `useRef`).
