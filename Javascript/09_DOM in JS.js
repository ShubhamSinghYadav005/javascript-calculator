// <!DOCTYPE html>
// <html lang="en">

// <head>
//     <meta charset="UTF-8">

//     <!-- Makes webpage responsive on different screen sizes -->
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">

//     <title>DOM Complete Notes</title>

//     <style>

//         /* =========================
//            BASIC PAGE STYLING
//            ========================= */

//         body {
//             font-family: Arial, sans-serif;
//             padding: 30px;
//         }

//         .box {
//             padding: 20px;
//             margin: 20px 0;
//             border: 2px solid black;
//         }

//         .active {
//             background-color: lightgreen;
//         }

//         .highlight {
//             color: red;
//             font-weight: bold;
//         }

//     </style>
// </head>


// <body>

//     <!-- =========================================================
//          HTML ELEMENTS
//          JavaScript will access these elements using DOM
//          ========================================================= -->


//     <h1 id="title">Hello DOM</h1>

//     <p id="message">
//         This is a paragraph.
//     </p>


//     <!-- Buttons for demonstrating events -->

//     <button id="changeTextBtn">
//         Change Text
//     </button>

//     <button id="changeColorBtn">
//         Change Color
//     </button>

//     <button id="addBtn">
//         Add Paragraph
//     </button>

//     <button id="removeBtn">
//         Remove Paragraph
//     </button>

//     <button id="classBtn">
//         Toggle Class
//     </button>


//     <!-- Elements having the same class -->

//     <div class="box">

//         <p class="text">Paragraph 1</p>

//         <p class="text">Paragraph 2</p>

//         <p class="text">Paragraph 3</p>

//     </div>


//     <!-- =========================================================
//          JAVASCRIPT
//          ========================================================= -->

//     <script>


//         // =========================================================
//         // 1. WHAT IS DOM?
//         // =========================================================

//         /*
        
//         DOM = Document Object Model

//         When the browser loads an HTML page,
//         it converts the HTML document into a tree of objects.

//         JavaScript uses the DOM to interact with the webpage.

//         Using DOM we can:

//         1. Select HTML elements
//         2. Change text
//         3. Change HTML
//         4. Change CSS
//         5. Change attributes
//         6. Create new elements
//         7. Remove elements
//         8. Handle events
//         9. Add/remove CSS classes
//         10. Navigate between elements

//         */


//         /*
        
//         Example HTML:

//         <body>

//             <h1>Hello</h1>

//             <p>Welcome</p>

//         </body>


//         DOM tree looks conceptually like:

//         Document
//             |
//             └── html
//                  |
//                  └── body
//                       |
//                       ├── h1
//                       |    |
//                       |    └── "Hello"
//                       |
//                       └── p
//                            |
//                            └── "Welcome"

//         */


//         // =========================================================
//         // 2. document OBJECT
//         // =========================================================

//         /*
        
//         "document" represents the complete HTML document.

//         JavaScript starts interacting with HTML through:

//         document

//         Example:

//         document.title

//         */

//         console.log(document);


//         // =========================================================
//         // 3. SELECT ELEMENT USING getElementById()
//         // =========================================================

//         /*
        
//         HTML:

//         <h1 id="title">Hello DOM</h1>

//         JavaScript:

//         document.getElementById("title")

//         It finds the element whose id is "title".

//         */


//         let title = document.getElementById("title");

//         console.log(title);


//         // Output conceptually:

//         // <h1 id="title">Hello DOM</h1>


//         // =========================================================
//         // 4. getElementsByClassName()
//         // =========================================================

//         /*
        
//         HTML:

//         <p class="text">Paragraph 1</p>
//         <p class="text">Paragraph 2</p>
//         <p class="text">Paragraph 3</p>

//         */

//         let paragraphs =
//             document.getElementsByClassName("text");


//         console.log(paragraphs);


//         /*
        
//         It selects ALL elements having class="text".

//         Result:

//         HTMLCollection

//         */


//         // =========================================================
//         // 5. getElementsByTagName()
//         // =========================================================

//         /*
        
//         It selects elements using their HTML tag name.

//         Example:

//         document.getElementsByTagName("p")

//         means:

//         Select all <p> elements.

//         */


//         let allParagraphs =
//             document.getElementsByTagName("p");


//         console.log(allParagraphs);


//         // =========================================================
//         // 6. querySelector()
//         // =========================================================

//         /*
        
//         querySelector() uses CSS selectors.

//         It returns ONLY THE FIRST matching element.

//         */


//         // Select using ID

//         let message =
//             document.querySelector("#message");


//         // "#" means ID


//         console.log(message);


//         // Select using class

//         let firstText =
//             document.querySelector(".text");


//         // "." means class


//         console.log(firstText);


//         // Select using tag

//         let firstParagraph =
//             document.querySelector("p");


//         console.log(firstParagraph);


//         /*
        
//         IMPORTANT:

//         querySelector("#title")
//             → first element matching ID selector

//         querySelector(".text")
//             → first element having class text

//         querySelector("p")
//             → first <p>

//         */


//         // =========================================================
//         // 7. querySelectorAll()
//         // =========================================================

//         /*
        
//         querySelectorAll() also uses CSS selectors.

//         But it selects ALL matching elements.

//         */


//         let allText =
//             document.querySelectorAll(".text");


//         console.log(allText);


//         /*
        
//         Result:

//         NodeList

//         */


//         // =========================================================
//         // 8. textContent
//         // =========================================================

//         /*
        
//         textContent is used to:

//         READ text
//         and
//         CHANGE text

//         */


//         // Reading text

//         console.log(title.textContent);


//         // Output:

//         // Hello DOM


//         // Changing text

//         title.textContent = "DOM in JavaScript";


//         // Now webpage shows:

//         // DOM in JavaScript


//         // =========================================================
//         // 9. innerHTML
//         // =========================================================

//         /*
        
//         innerHTML is used to get or change
//         the HTML inside an element.

//         */


//         message.innerHTML =
//             "<b>Hello JavaScript!</b>";


//         /*
        
//         Difference:

//         textContent:

//         element.textContent = "<b>Hello</b>";

//         Browser displays:

//         <b>Hello</b>


//         innerHTML:

//         element.innerHTML = "<b>Hello</b>";

//         Browser interprets <b> as HTML.  // means use execute karega as html so bold me html likha aayega 

//         Result:

//         Hello (bold)

//         */


//         // =========================================================
//         // 10. CHANGING CSS USING style
//         // =========================================================

//         /*
        
//         JavaScript can directly change CSS
//         using the style property.

//         */


//         title.style.color = "blue";

//         title.style.backgroundColor = "lightyellow";

//         title.style.fontSize = "40px";


//         /*
        
//         CSS:

//         background-color

//         JavaScript:

//         backgroundColor

//         This is called camelCase.

//         */


//         // =========================================================
//         // 11. EVENTS
//         // =========================================================

//         /*
        
//         Event = something that happens on a webpage.

//         Examples:

//         click
//         mouseover
//         mouseout
//         keydown
//         keyup
//         input
//         change
//         submit

//         */


//         // Select button

//         let changeTextBtn =
//             document.getElementById("changeTextBtn");


//         // Add click event

//         changeTextBtn.addEventListener(
//             "click",
//             function () {

//                 title.textContent =
//                     "Button was clicked!";

//                 console.log("Button clicked!");

//             }
//         );


//         /*
        
//         Flow:

//         User clicks button
//                 ↓
//         click event occurs
//                 ↓
//         event listener runs
//                 ↓
//         function executes
//                 ↓
//         heading text changes

//         */


//         // =========================================================
//         // 12. CHANGE CSS USING EVENT
//         // =========================================================


//         let changeColorBtn =
//             document.getElementById("changeColorBtn");


//         changeColorBtn.addEventListener(
//             "click",
//             function () {

//                 title.style.color = "red";

//                 title.style.backgroundColor = "yellow";

//             }
//         );


//         // =========================================================
//         // 13. CREATE NEW ELEMENT
//         // =========================================================

//         /*
        
//         document.createElement()

//         creates a new HTML element using JavaScript.

//         */


//         let newParagraph =
//             document.createElement("p");


//         /*
        
//         At this point:

//         <p>

//         has been created in memory.

//         But it is NOT yet visible on the webpage.

//         */


//         newParagraph.textContent =
//             "This paragraph was created using JavaScript.";


//         console.log(newParagraph);


//         // =========================================================
//         // 14. appendChild()
//         // =========================================================

//         /*
        
//         appendChild() adds an element
//         inside another element.

//         */


//         let addBtn =
//             document.getElementById("addBtn");


//         addBtn.addEventListener(
//             "click",
//             function () {

//                 document.body.appendChild(newParagraph);

//             }
//         );


//         /*
        
//         Flow:

//         createElement()
//              ↓
//         element created
//              ↓
//         appendChild()
//              ↓
//         element added to DOM
//              ↓
//         element appears on webpage

//         */


//         // =========================================================
//         // 15. REMOVE ELEMENT
//         // =========================================================


//         let removeBtn =
//             document.getElementById("removeBtn");


//         removeBtn.addEventListener(
//             "click",
//             function () {

//                 newParagraph.remove();

//             }
//         );


//         /*
        
//         remove() removes the element from DOM.

//         */


//         // =========================================================
//         // 16. ATTRIBUTES
//         // =========================================================

//         /*
        
//         HTML attributes are things like:

//         id
//         class
//         src
//         href
//         alt
//         type
//         value

//         JavaScript can read and modify them.

//         */


//         /*
        
//         getAttribute()
//         ----------------

//         Gets the value of an attribute.

//         Example:

//         let value = element.getAttribute("id");

//         */


//         /*
        
//         setAttribute()
//         ----------------

//         Sets or changes an attribute.

//         Example:

//         element.setAttribute("id", "newId");

//         */


//         /*
        
//         removeAttribute()
//         ------------------

//         Removes an attribute.

//         Example:

//         element.removeAttribute("id");

//         */


//         // =========================================================
//         // 17. classList
//         // =========================================================

//         /*
        
//         classList is used to work with CSS classes.

//         Main methods:

//         add()
//         remove()
//         toggle()
//         contains()

//         */


//         // ---------------------------------------------------------
//         // classList.add()
//         // ---------------------------------------------------------

//         /*
        
//         Adds a CSS class.

//         */


//         title.classList.add("active");


//         /*
        
//         Now title has:

//         class="active"

//         */


//         // ---------------------------------------------------------
//         // classList.remove()
//         // ---------------------------------------------------------

//         /*
        
//         Removes a CSS class.

//         Example:

//         title.classList.remove("active");

//         */


//         // ---------------------------------------------------------
//         // classList.toggle()
//         // ---------------------------------------------------------

//         /*
        
//         toggle() works like a switch.

//         If class exists:
//             → remove it

//         If class doesn't exist:
//             → add it

//         */


//         let classBtn =
//             document.getElementById("classBtn");


//         classBtn.addEventListener(
//             "click",
//             function () {

//                 title.classList.toggle("active");

//             }
//         );


//         // ---------------------------------------------------------
//         // classList.contains()
//         // ---------------------------------------------------------

//         /*
        
//         Checks whether a class exists.

//         Returns:

//         true
//         or
//         false

//         */


//         console.log(
//             title.classList.contains("active")
//         );


//         // =========================================================
//         // 18. DOM TRAVERSAL
//         // =========================================================

//         /*
        
//         DOM Traversal means:

//         Moving from one DOM element
//         to another related element.

//         Important properties:

//         parentElement
//         children
//         firstElementChild
//         lastElementChild
//         nextElementSibling
//         previousElementSibling

//         */


//         // ---------------------------------------------------------
//         // parentElement
//         // ---------------------------------------------------------

//         let firstP =
//             document.querySelector(".text");


//         console.log(firstP.parentElement);


//         /*
        
//         firstP:

//         <p class="text">Paragraph 1</p>

//         parentElement:

//         <div class="box">

//         */


//         // ---------------------------------------------------------
//         // children
//         // ---------------------------------------------------------

//         let box =
//             document.querySelector(".box");


//         console.log(box.children);


//         /*
        
//         Returns the child elements of .box.

//         */


//         // ---------------------------------------------------------
//         // firstElementChild
//         // ---------------------------------------------------------

//         console.log(box.firstElementChild);


//         // Returns:

//         // Paragraph 1


//         // ---------------------------------------------------------
//         // lastElementChild
//         // ---------------------------------------------------------

//         console.log(box.lastElementChild);


//         // Returns:

//         // Paragraph 3


//         // ---------------------------------------------------------
//         // nextElementSibling
//         // ---------------------------------------------------------

//         console.log(firstP.nextElementSibling);


//         // Returns:

//         // Paragraph 2


//         // ---------------------------------------------------------
//         // previousElementSibling
//         // ---------------------------------------------------------

//         console.log(
//             firstP.nextElementSibling.previousElementSibling
//         );


//         // Returns:

//         // Paragraph 1


//         // =========================================================
//         // 19. EVENT OBJECT
//         // =========================================================

//         /*
        
//         When an event occurs,
//         JavaScript can receive information about that event.

//         This information is stored in an event object.

//         */


//         changeTextBtn.addEventListener(
//             "click",
//             function (event) {

//                 console.log(event);

//             }
//         );


//         /*
        
//         event object can contain information such as:

//         event.type
//         event.target
//         event.currentTarget

//         */


//         // =========================================================
//         // 20. event.target
//         // =========================================================

//         changeColorBtn.addEventListener(
//             "click",
//             function (event) {

//                 console.log(event.target);

//             }
//         );


//         /*
        
//         event.target tells us:

//         "Which element actually triggered the event?"

//         */


//         // =========================================================
//         // 21. INPUT EVENT EXAMPLE
//         // =========================================================

//         /*
        
//         Example HTML:

//         <input id="nameInput">

//         JavaScript:

//         let input = document.getElementById("nameInput");

//         input.addEventListener("input", function(event) {

//             console.log(event.target.value);

//         });

//         Every time user types,
//         the current value can be obtained.

//         */


//         // =========================================================
//         // 22. IMPORTANT DOM CONCEPT
//         // =========================================================

//         /*
        
//         DOM manipulation usually follows:

//         SELECT
//            ↓
//         MODIFY
//            ↓
//         RESULT


//         Example:

//         SELECT:

//         let title = document.querySelector("#title");


//         MODIFY:

//         title.textContent = "Hello";


//         RESULT:

//         HTML webpage changes.

//         */


//         // =========================================================
//         // 23. QUICK REVISION
//         // =========================================================

//         /*
        
//         ==============================
//         DOM
//         ==============================

//         DOM = Document Object Model

//         Browser converts HTML into a DOM tree.

//         JavaScript uses DOM to interact with HTML.


//         ==============================
//         SELECTING ELEMENTS
//         ==============================

//         document.getElementById("id")

//         document.getElementsByClassName("class")

//         document.getElementsByTagName("tag")

//         document.querySelector("selector")

//         document.querySelectorAll("selector")


//         ==============================
//         CONTENT
//         ==============================

//         element.textContent

//         element.innerHTML


//         ==============================
//         CSS
//         ==============================

//         element.style.color

//         element.style.backgroundColor

//         element.style.fontSize


//         ==============================
//         ATTRIBUTES
//         ==============================

//         element.getAttribute()

//         element.setAttribute()

//         element.removeAttribute()


//         ==============================
//         CREATE / REMOVE
//         ==============================

//         document.createElement()

//         element.appendChild()

//         element.remove()


//         ==============================
//         CLASSES
//         ==============================

//         element.classList.add()

//         element.classList.remove()

//         element.classList.toggle()

//         element.classList.contains()


//         ==============================
//         EVENTS
//         ==============================

//         element.addEventListener()


//         Common events:

//         click
//         mouseover
//         mouseout
//         keydown
//         keyup
//         input
//         change
//         submit


//         ==============================
//         DOM TRAVERSAL
//         ==============================

//         element.parentElement

//         element.children

//         element.firstElementChild

//         element.lastElementChild

//         element.nextElementSibling

//         element.previousElementSibling


//         ==============================
//         BASIC DOM FORMULA
//         ==============================

//         Select
//            ↓
//         Modify
//            ↓
//         Webpage changes


//         */


//         // =========================================================
//         // END
//         // =========================================================


//     </script>

// </body>

// </html>