# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.




<divclassName=" h-screen w-screen"style={{

    backgroundColor:"var(--primary-bg)",

    color:"var(--primary-text)",

    height:"100vh",

    width:"100vw",

  }}>

    `<Navbaar/>`

    `<DarkMode/>`

    <divclassName="p-6">

    <h1className="text-2xl font-serif">Test Page (Roboto Slab)`</h1>`

    <h1className="text-2xl font-sans">Test Page (Alan Sans)`</h1>`

    <h1className="text-2xl font-display">Test Page (Signika Negative)`</h1>`

    <h1className="text-2xl font-dosis">Test Page (Dosis)`</h1>`

    <h1className="text-2xl font-mono">Test Page (SUSE Mono)`</h1>`

    <button

    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md"

    onClick={handleClick}

    >

    Show Toast

    `</button>`

    `</div>`

    `</div>`
