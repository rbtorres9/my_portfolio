// skills.html
// highlight toggle behaviour
const langDict = new Map([
    ['Python', ['Django','OOP',]],  
    ['JavaScript', ['React', 'JavaScript',]],
    ['Java', ['OOP',]]
])

const pLangTable = document.getElementById("currentSkills_lang");
const topicList = document.querySelectorAll("#currentSkills_csTopics span");

function matchLang(lang) {
  const topics = langDict.get(lang) ?? [];
  topicList.forEach((span) => {
    const text = span.textContent;
    span.classList.toggle("selected", topics.includes(text));
  });
}


pLangTable.addEventListener("click", (event) => {
  const row = event.target.closest("tbody tr");
  if (!row) return;

  const activeRow = row.classList.contains("selected");

  pLangTable.querySelectorAll("tr.selected").forEach((row) => {
      row.classList.remove("selected");
  });

  if (!activeRow) {
    row.classList.add("selected");
    const lang = row.querySelectorAll('td')[0].textContent;
    console.log(`Current highlighted: ${lang}`);
    matchLang(lang);
  } else {
    console.log("Current highlighted: None");
    matchLang(null);
  }
});

