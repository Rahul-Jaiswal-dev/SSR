# React SSR From Scratch (Without Frameworks)

This is ssr only and does not implement RSC components 
HydrateRoot: Does hydration client side, i.e, attaching event listeners in client side on existing dom. On server html page, button is rendered wih 0 count with no event listeners attached. It is done client side and it re executes the components and if there is mismatch in tree at server and client side it gives hydration error.
CreateRoot is used only for CSR apps and creates tee from scratch. HydrateRoot we use as we do not want to create tree from scratch, just do hydration to existing tree.

What happens internally?
1. Server generates HTML using React SSR.
2. Browser receives and displays the HTML.
3. Browser downloads the React JavaScript bundle.
4. React associates its component tree with the existing DOM.
5. Event handlers and React functionality become active.
Before hydration (HTML from server)
<div id="root">

<h1>Hello React</h1>

</div>

After ReactDOM.hydrate()
Existing DOM is reused and made interactive by React.
