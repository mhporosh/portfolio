export const pad2 = (n) => String(n).padStart(2, "0");

/** "https://github.com/mhporosh/" -> "github.com/mhporosh" */
export const displayUrl = (url = "") => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, "");

export const highlightedSkills = (categories = [], limit = 5) =>
  categories
    .flatMap((category) => category.skills.map((skill) => ({ ...skill, icon: category.icon })))
    .filter((skill) => skill.is_highlighted)
    .slice(0, limit);

export const countSkills = (categories = []) =>
  categories.reduce((total, category) => total + category.skills.length, 0);
