// =============================================================
// Mini Project — Contact Card
// =============================================================

/*
STEP 1 — Create these DOM references (exact names):
  - const form = document.getElementById("contactForm")
  - const contactsList = document.getElementById("contacts")
  - const status = document.getElementById("status")
  - const clearBtn = document.getElementById("clearBtn")
*/
const form = document.getElementById("contactForm");
const contactsList = document.getElementById("contacts");
const status = document.getElementById("status");
const clearBtn = document.getElementById("clearBtn");

/*
STEP 2 — Write a helper function named createContactCard(dataObject)
  - Function name: createContactCard
  - Parameter: an object with keys { first, last, email, phone, fav }
  - Returns: a <div> element with class "contact" (the card)
*/
function createContactCard({ first, last, email, phone, fav }) {
  // STEP 2A — Compute initials (variable name: initials)
  const f = (first || "").trim();
  const l = (last || "").trim();
  const initials =
    (f[0] ? f[0].toUpperCase() : "") + (l[0] ? l[0].toUpperCase() : "");

  // STEP 2B — Create the outer <div> (variable name: card)
  const card = document.createElement("div");
  card.className = "contact";

  // STEP 2C — Fill card content with these classes:
  // avatar, contact-body, name, meta, badge (only if fav is true)
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = initials || "•";

  const body = document.createElement("div");
  body.className = "contact-body";

  const nameRow = document.createElement("div");
  nameRow.className = "name";
  nameRow.textContent = `${f} ${l}`.trim() || "(No name)";

  if (fav) {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = "★ Favorite";
    nameRow.appendChild(document.createTextNode(" "));
    nameRow.appendChild(badge);
  }

  const meta = document.createElement("div");
  meta.className = "meta";

  // Email link
  const emailLink = document.createElement("a");
  emailLink.href = `mailto:${email || ""}`;
  emailLink.textContent = email || "—";

  // Phone link (basic sanitizing for tel:)
  const telHref = (phone || "").replace(/[^\d+]/g, "");
  const phoneLink = document.createElement("a");
  phoneLink.href = telHref ? `tel:${telHref}` : "#";
  phoneLink.textContent = phone || "—";

  // Join meta
  meta.appendChild(emailLink);
  meta.appendChild(document.createTextNode(" · "));
  meta.appendChild(phoneLink);

  body.appendChild(nameRow);
  body.appendChild(meta);

  card.appendChild(avatar);
  card.appendChild(body);

  // STEP 2D — return card
  return card;
}

/*
STEP 3 — Write a helper function named showToast()
  - Action: unhides #status, then hides it after 2000ms
*/
let toastTimer;
function showToast() {
  if (!status) return;
  status.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    status.hidden = true;
  }, 2000);
}

/*
STEP 4 — Write a helper function named removeEmptyState()
  - Action: if an element with class ".empty" exists inside #contacts, remove it
*/
function removeEmptyState() {
  const empty = contactsList.querySelector(".empty");
  if (empty) empty.remove();
}

/*
STEP 5 — Write a helper function named restoreEmptyState()
  - Action: replace the innerHTML of #contacts with the default empty-state block
*/
function restoreEmptyState() {
  if (!contactsList) return;
  contactsList.innerHTML =
    '<div class="empty">No contacts yet — add your first one!</div>';
}

/*
STEP 6 — Add a "submit" listener on form that runs an inline function
  - Read inputs into exact variable names:
      first, last, email, phone, fav
  - Build a card with createContactCard({ first, last, email, phone, fav })
  - Call removeEmptyState(), then append the new card to contactsList
  - Call showToast(), then reset the form
*/
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const first = document.getElementById("firstName")?.value || "";
  const last = document.getElementById("lastName")?.value || "";
  const email = document.getElementById("email")?.value || "";
  const phone = document.getElementById("phone")?.value || "";
  const fav = !!document.getElementById("fav")?.checked;

  const card = createContactCard({ first, last, email, phone, fav });
  removeEmptyState();
  contactsList?.appendChild(card);

  showToast();
  form.reset();
  document.getElementById("firstName")?.focus();
});

/*
STEP 7 — Add a "click" listener on clearBtn
  - When clicked, call restoreEmptyState()
*/
clearBtn.addEventListener("click", () => {
  restoreEmptyState();
});
