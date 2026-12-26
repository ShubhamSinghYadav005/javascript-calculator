

/*
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Events and Event Listeners</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            padding: 30px;
        }

        button {
            padding: 10px 15px;
            margin: 5px;
            cursor: pointer;
        }

        .box {
            width: 200px;
            padding: 20px;
            margin: 15px 0;
            background-color: lightblue;
        }

        .highlight {
            background-color: yellow;
        }
    </style>
</head>

<body>

    <h1>Events and Event Listeners in JavaScript</h1>

    <!-- Elements for event examples -->

    <p id="para">
        Hello, I am a paragraph.
    </p>

    <button id="btn1">Change Paragraph</button>
    <button id="btn2">Change Background</button>
    <button id="btn3">Add Highlight</button>
    <button id="btn4">Remove Highlight</button>
    <button id="btn5">Remove Click Listener</button>

    <hr>

    <!-- Mouse event -->

    <div id="box" class="box">
        Move your mouse here
    </div>

    <hr>

    <!-- Input event -->

    <input type="text" id="nameInput" placeholder="Enter your name">
    <p id="output">Your text will appear here.</p>

    <hr>

    <!-- Event object -->

    <button id="eventBtn">Show Event Details</button>
    <p id="eventOutput"></p>

    <hr>

    <!-- Event bubbling -->

    <div id="parent" style="padding: 25px; background: lightgreen;">
        Parent Div

        <button id="child">Child Button</button>
    </div>

    <script>

        // =========================================
        // 1. SELECTING HTML ELEMENTS
        // =========================================

        let para = document.getElementById("para");
        let btn1 = document.getElementById("btn1");
        let btn2 = document.getElementById("btn2");
        let btn3 = document.getElementById("btn3");
        let btn4 = document.getElementById("btn4");
        let btn5 = document.getElementById("btn5");


        // =========================================
        // 2. EVENT USING onclick
        // =========================================

        btn1.onclick = function() {
            para.textContent = "Paragraph text has changed!";
        };


        // =========================================
        // 3. EVENT USING addEventListener()
        // =========================================

        function changeBackground() {
            document.body.style.backgroundColor = "lightyellow";
        }

        btn2.addEventListener("click", changeBackground);


        // =========================================
        // 4. ADDING A CLASS USING classList.add()
        // =========================================

        btn3.addEventListener("click", function() {
            para.classList.add("highlight");
        });


        // =========================================
        // 5. REMOVING A CLASS USING classList.remove()
        // =========================================

        btn4.addEventListener("click", function() {
            para.classList.remove("highlight");
        });


        // =========================================
        // 6. REMOVING AN EVENT LISTENER
        // =========================================

        function showMessage() {
            console.log("Button clicked!");
        }

        btn5.addEventListener("click", function() {
            btn2.removeEventListener("click", changeBackground);

            console.log("Background change listener removed!");
        });

        // The btn2 listener can now be removed by clicking btn5.


        // =========================================
        // 7. MOUSE EVENTS
        // =========================================

        let box = document.getElementById("box");

        box.addEventListener("mouseenter", function() {
            box.style.backgroundColor = "orange";
            box.textContent = "Mouse entered!";
        });

        box.addEventListener("mouseleave", function() {
            box.style.backgroundColor = "lightblue";
            box.textContent = "Move your mouse here";
        });


        // =========================================
        // 8. INPUT EVENT
        // =========================================

        let nameInput = document.getElementById("nameInput");
        let output = document.getElementById("output");

        nameInput.addEventListener("input", function() {
            output.textContent = nameInput.value;
        });


        // =========================================
        // 9. EVENT OBJECT
        // =========================================

        let eventBtn = document.getElementById("eventBtn");
        let eventOutput = document.getElementById("eventOutput");

        eventBtn.addEventListener("click", function(event) {
            console.log(event);

            console.log("Event type:", event.type);
            console.log("Target:", event.target);
            console.log("Current Target:", event.currentTarget);

            eventOutput.textContent =
                "Event type: " + event.type;
        });


        // =========================================
        // 10. KEYBOARD EVENT
        // =========================================

        nameInput.addEventListener("keydown", function(event) {
            console.log("Key pressed:", event.key);
        });


        // =========================================
        // 11. EVENT BUBBLING
        // =========================================

        let parent = document.getElementById("parent");
        let child = document.getElementById("child");

        parent.addEventListener("click", function() {
            console.log("Parent clicked");
        });

        child.addEventListener("click", function() {
            console.log("Child clicked");
        });


        // =========================================
        // 12. STOPPING EVENT PROPAGATION
        // =========================================

        /*
        child.addEventListener("click", function(event) {
            event.stopPropagation();
            console.log("Child clicked");
        });
        */


        // =========================================
        // 13. PREVENTING DEFAULT ACTION
        // =========================================

        /*
        let link = document.getElementById("myLink");

        link.addEventListener("click", function(event) {
            event.preventDefault();
        });
        

    </script>

</body>
</html>

*/



/*
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JS removeEventListener Demo</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100vh;
            gap: 20px;
            background-color: #f4f4f9;
        }
        button {
            padding: 12px 24px;
            font-size: 16px;
            cursor: pointer;
            border: none;
            border-radius: 5px;
            transition: background 0.3s;
        }
        #clickBtn {
            background-color: #007bff;
            color: white;
        }
        #clickBtn:hover {
            background-color: #0056b3;
        }
        #removeBtn {
            background-color: #dc3545;
            color: white;
        }
        #removeBtn:hover {
            background-color: #bd2130;
        }
    </style>
</head>
<body>

    <button id="clickBtn">Click Me (Check Console)</button>
    <button id="removeBtn">Remove Click Event</button>

    <script>
        // 1. Select the DOM elements
        const clickButton = document.getElementById("clickBtn");
        const removeButton = document.getElementById("removeBtn");

        // 2. Define a named callback function
        // Note: removeEventListener requires a reference to the exact same function
        function handleClick() {
            console.log("Button was clicked! Hello World!");
        }

        // 3. Attach the event listener to the first button
        clickButton.addEventListener("click", handleClick);

        // 4. Attach an event listener to the second button to remove the first listener
        removeButton.addEventListener("click", function() {
            clickButton.removeEventListener("click", handleClick);
            console.log("Success: The click event listener has been removed.");
            
            // Optional: Visually update UI to show it's disabled
            clickButton.style.opacity = "0.5";
            clickButton.style.cursor = "not-allowed";
            clickButton.innerText = "Event Removed";
        });
    </script>
</body>
</html> 
*/