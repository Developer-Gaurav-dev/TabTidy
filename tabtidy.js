
(function () {
  // Check if TabTidy is already open
  const oldPanel = document.getElementById("tabtidy-panel");

  if (oldPanel) {
    oldPanel.remove();
    document.getElementById("tabtidy-style")?.remove();
    return;
  }

  // Save the original page styles
  const properties = ["background-color", "color", "font-size"];

  const originalStyles = {};

  properties.forEach(function (property) {
    originalStyles[property] = {
      value: document.body.style.getPropertyValue(property),
      priority: document.body.style.getPropertyPriority(property)
    };
  });

  // Remember whether focus mode was already active
  const hadFocusClass = document.body.classList.contains("tt-focus");

  // Create the TabTidy panel
  const panel = document.createElement("div");
  panel.id = "tabtidy-panel";

  panel.innerHTML = `
    <div class="tt-header">
      <strong>✨ TabTidy</strong>
      <button id="tt-close">×</button>
    </div>

    <p>Make this page yours!</p>

    <button id="tt-focus">Toggle Focus Mode</button>
    <button id="tt-dark">Dark Background</button>
    <button id="tt-light">Light Background</button>

    <div class="tt-row">
      <button id="tt-smaller">A-</button>
      <button id="tt-bigger">A+</button>
    </div>

    <button id="tt-reset">Reset Page</button>

    <small>Made by a student 💻</small>
  `;

  // Add the panel design
  const style = document.createElement("style");
  style.id = "tabtidy-style";

  style.textContent = `
    #tabtidy-panel {
      position: fixed;
      top: 20px;
      right: 20px;
      width: 230px;
      padding: 16px;
      background: #202124;
      color: white;
      font: 14px Arial, sans-serif;
      border: 1px solid #555;
      border-radius: 12px;
      box-shadow: 0 5px 25px #0005;
      z-index: 2147483647;
    }

    #tabtidy-panel button {
      padding: 9px;
      margin: 4px 0;
      border: 0;
      border-radius: 6px;
      cursor: pointer;
      background: #383a40;
      color: white;
    }

    #tabtidy-panel > button,
    #tabtidy-panel .tt-row {
      width: 100%;
    }

    #tabtidy-panel .tt-row {
      display: flex;
      gap: 8px;
    }

    #tabtidy-panel .tt-row button {
      flex: 1;
    }

    #tabtidy-panel .tt-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    #tabtidy-panel small {
      display: block;
      margin-top: 12px;
      color: #aaa;
    }

    body.tt-focus header,
    body.tt-focus nav,
    body.tt-focus aside,
    body.tt-focus footer,
    body.tt-focus [role="banner"],
    body.tt-focus [role="complementary"] {
      display: none !important;
    }
  `;

  // Add everything to the webpage
  document.head.appendChild(style);
  document.body.appendChild(panel);

  // Focus mode
  document.getElementById("tt-focus").onclick = function () {
    document.body.classList.toggle("tt-focus");
  };

  // Dark background
  document.getElementById("tt-dark").onclick = function () {
    document.body.style.backgroundColor = "#202124";
    document.body.style.color = "white";
  };

  // Light background
  document.getElementById("tt-light").onclick = function () {
    document.body.style.backgroundColor = "#ffffff";
    document.body.style.color = "#222222";
  };

  // Text size
  let fontSize = parseFloat(
    getComputedStyle(document.body).fontSize
  ) || 16;

  document.getElementById("tt-bigger").onclick = function () {
    fontSize += 2;
    document.body.style.fontSize = fontSize + "px";
  };

  document.getElementById("tt-smaller").onclick = function () {
    fontSize = Math.max(10, fontSize - 2);
    document.body.style.fontSize = fontSize + "px";
  };

  // Reset the page
  document.getElementById("tt-reset").onclick = function () {
    properties.forEach(function (property) {
      const original = originalStyles[property];

      if (original.value) {
        document.body.style.setProperty(
          property,
          original.value,
          original.priority
        );
      } else {
        document.body.style.removeProperty(property);
      }
    });

    document.body.classList.toggle(
      "tt-focus",
      hadFocusClass
    );

    panel.remove();
    style.remove();
  };

  // Close the panel without resetting page changes
  document.getElementById("tt-close").onclick = function () {
    panel.remove();
    style.remove();
  };
})();
