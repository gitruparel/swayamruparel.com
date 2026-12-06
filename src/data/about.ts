export interface HobbyGroup {
  label: string;
  items: string[];
}

export interface BeyondAcademicItem {
  title: string;
  meta: string;
  description: string;
}

export const ABOUT_META = {
  eyebrow: "About me",
  headline: "About me",
  bio: "I'm Swayam Ruparel. I'm someone who likes staying curious, figuring things out, and keeping myself occupied. I enjoy solving problems, building useful things, and finding ways to make them better. I'm ambitious and persistent, and I believe in putting in the work to get where I want to be. Outside of that, I'm someone who enjoys a little bit of everything — music across genres, movies, TV shows, anime, driving, and exploring new places. I enjoy staying active too, whether it's at the gym, going for a run, or playing badminton and lawn tennis. I used to spend quite a bit of time cycling as well. I've also had a taste of working life beyond academics, having spent some time helping out at my uncle's tarpaulin distribution shop. There's always something I want to learn, somewhere I want to go, or something I want to work on. I guess I just enjoy keeping life interesting and moving forward.",
};

export const ABOUT_HOBBIES: HobbyGroup[] = [
  {
    label: "Staying Active",
    items: ["Gym", "Running", "Badminton", "Lawn Tennis", "Cycling"],
  },
  {
    label: "On the Move",
    items: ["Driving", "Exploring New Places"],
  },
  {
    label: "Music & Screen",
    items: ["Music Across Genres", "Movies", "TV Shows", "Anime"],
  },
];

export const ABOUT_ACCOMPLISHMENTS: BeyondAcademicItem[] = [
  {
    title: "Treasurer — Student Council, FCRIT",
    meta: "July 2026 – Present · Leadership",
    description:
      "Overseeing finances, budgets, and operations for student council initiatives — including leading financial operations for FACES 2026, FCRIT's flagship sports and cultural festival, and gearing up for the next edition.",
  },
  {
    title: "Deputy PR Head — Green Club, FCRIT",
    meta: "2025 – July 2026 · Outreach",
    description:
      "Managed external communications, event promotion, and cross-team coordination for a sustainability council of 150+ student members.",
  },
  {
    title: "Family Business — Tarpaulin Distribution Shop",
    meta: "Hands-On Operations",
    description:
      "Spent time helping out at my uncle's tarpaulin distribution shop, getting practical exposure to day-to-day customer work and running things on the ground beyond classrooms.",
  },
];
