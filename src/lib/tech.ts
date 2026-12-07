import { profile } from "@/data/profile";
import { icons, type TechName } from "@/lib/icons";

const order = Object.keys(icons);
const inSkillCards = new Set<TechName>(profile.skills.flatMap((skill) => skill.tools));

/**
 * Mọi công nghệ hiện trên trang, không trùng: logo ở thẻ kỹ năng + công nghệ của từng dự án + otherTech.
 * Xếp theo thứ tự trong src/lib/icons.tsx. Dải logo ở mục Kỹ năng, số "Công nghệ đã dùng",
 * terminal và trợ lý AI đều lấy từ đây nên luôn khớp nhau.
 */
export const allTech: TechName[] = [
  ...new Set<TechName>([
    ...inSkillCards,
    ...profile.projects.flatMap((project) => project.tags),
    ...profile.otherTech,
  ]),
].sort((a, b) => order.indexOf(a) - order.indexOf(b));

/** Công nghệ không có trong thẻ kỹ năng nào (terminal và trợ lý AI ghi là "Ngoài ra") */
export const extraTech = allTech.filter((name) => !inSkillCards.has(name));
