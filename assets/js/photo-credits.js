document.addEventListener("click", event => {
  const credit = document.querySelector(".photo-credit[open]");
  if (credit && !credit.contains(event.target)) credit.open = false;
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    const credit = document.querySelector(".photo-credit[open]");
    if (credit) {
      if (credit.contains(document.activeElement)) credit.querySelector("summary").focus();
      credit.open = false;
    }
  }
});
