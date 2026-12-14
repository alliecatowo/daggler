const tabList = document.querySelector(".steps");
const tabs = [...tabList.querySelectorAll('[role="tab"]')];

function selectTab(currentTab) {
  for (const tab of tabs) {
    const selected = tab === currentTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;

    const panel = document.getElementById(tab.getAttribute("aria-controls"));
    panel.hidden = !selected;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    panel.tabIndex = 0;
  }
}

selectTab(tabs[0]);
tabList.hidden = false;

tabList.addEventListener("click", (event) => {
  const tab = event.target.closest('[role="tab"]');
  if (tab) selectTab(tab);
});

tabList.addEventListener("keydown", (event) => {
  const current = tabs.indexOf(event.target);
  const positions = {
    ArrowLeft: (current - 1 + tabs.length) % tabs.length,
    ArrowRight: (current + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  };
  if (!Object.hasOwn(positions, event.key)) return;

  event.preventDefault();
  const nextTab = tabs[positions[event.key]];
  selectTab(nextTab);
  nextTab.focus();
});

const copyButton = document.querySelector(".copy-button");
const prompt = document.getElementById("sample-prompt");
const copyStatus = document.getElementById("copy-status");

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(prompt.innerText.trim());
      copyButton.textContent = "Copied";
      copyStatus.textContent = "Prompt copied to clipboard.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(prompt);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copyButton.textContent = "Prompt selected";
      copyStatus.textContent =
        "Prompt selected. Use your device’s copy command.";
    }
  });
}
