const root = document.documentElement

// Sections fade in as you scroll to them.
const seen = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return
    entry.target.classList.add("in")
    seen.unobserve(entry.target)
  })
}, { rootMargin: "0px 0px -8% 0px" })
document.querySelectorAll("[data-reveal]").forEach((el) => seen.observe(el))

// The line under the name appears letter by letter. Screen readers get it whole.
const role = document.querySelector("[data-type]")
const words = role.textContent
role.setAttribute("role", "text")
role.setAttribute("aria-label", words)
role.replaceChildren(...[...words].map((letter, n) => {
  const i = document.createElement("i")
  i.textContent = letter
  i.ariaHidden = "true"
  i.style.setProperty("--n", n)
  return i
}))

// The light on a card's border follows the mouse.
document.querySelectorAll(".card").forEach((card) => card.addEventListener("pointermove", (event) => {
  const box = card.getBoundingClientRect()
  card.style.setProperty("--x", `${event.clientX - box.left}px`)
  card.style.setProperty("--y", `${event.clientY - box.top}px`)
}))

// Light, dark or the same as the device.
const buttons = document.querySelectorAll("[data-set]")
const show = () => buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.set === (root.dataset.theme || "system")))
buttons.forEach((button) => button.addEventListener("click", () => {
  const choice = button.dataset.set
  if (choice === "system") delete root.dataset.theme
  else root.dataset.theme = choice
  try { localStorage.setItem("theme", choice) } catch (e) {}
  show()
}))
show()
