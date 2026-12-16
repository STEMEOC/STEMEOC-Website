/**
 * Extra content for program pages that the Program table has no fields for:
 * hero copy, stats, competition categories, photos and each edition of the
 * event. Keyed by program slug. Programs without an entry get the page built
 * from their table row alone.
 *
 * Event facts come from STEMEOC's website and Facebook page and from press
 * coverage (Khmer Times, Phnom Penh Post, ICIA, NEP, AUPPHS-FA).
 */

export type CategoryIcon = "tug" | "sumo" | "soccer" | "innovator" | "engineer" | "mission";

export type ProgramCategory = {
  name: string;
  description: string;
  icon: CategoryIcon;
  /** Optional photo; the card shows the icon panel without one. */
  image?: string;
  fee?: string;
  learnMoreUrl?: string;
  registerUrl?: string;
};

export type Stat = { value: string; label: string };
/** `contain` shows the whole image (posters, logos) instead of cropping it. */
export type Photo = { src: string; alt: string; contain?: boolean };

export type WinnerTeam = {
  /** Team or project name. */
  name?: string;
  members?: string[];
  school?: string;
  country?: string;
  /** e.g. "1st place". Only set when the organizers published a ranking. */
  place?: string;
  /** Photo of the team, e.g. on stage with their certificates. Only use a
   *  photo confirmed to show this team. */
  photo?: string;
  /** A portrait for each student, keyed by their name exactly as written in
   *  `members`, e.g. { "HENG Bunkheang": "/uploads/winners/cro-2025/heng-bunkheang.jpg" }.
   *  Students without one show their initials. */
  portraits?: Record<string, string>;
};

export type WinnerGroup = {
  category: string;
  /** Age division, e.g. "Senior". */
  division?: string;
  teams: WinnerTeam[];
};

export type Winners = {
  intro?: string;
  groups: WinnerGroup[];
  /** Award-ceremony photos. */
  photos?: Photo[];
  /** Each award given and who presented it. */
  awards?: { name: string; presenter: string }[];
};

/** One edition of a program (CRO 2025, the 18th STEM Festival...). Each gets
 *  its own page at /projects/[program]/[event]. */
export type ProgramEvent = {
  slug: string;
  /** Short label for the card badge, e.g. "2026". */
  year: string;
  /** Display date, e.g. "7 February 2026". */
  date: string;
  title: string;
  venue?: string;
  /** One or two sentences, used on the card and in the page hero. */
  summary: string;
  /** Longer write-up for the event page. */
  body?: string[];
  highlights?: string[];
  stats?: Stat[];
  image?: string;
  /** The image is a poster or logo: show all of it rather than crop. */
  imageContain?: boolean;
  /** Header background photo, high-res 16:9. */
  hero?: string;
  photos?: Photo[];
  /** YouTube ID for the edition's highlight video. */
  video?: string;
  /** Link to the edition's full report (PDF). */
  reportUrl?: string;
  /** Teams or entries per category, for the participation bars. */
  participation?: { category: string; count: number }[];
  /** What the participation counts are. */
  participationUnit?: "people" | "teams";
  /** This edition's own sponsors and partners, grouped by tier. */
  sponsors?: { tier: string; items: { name: string; logo?: string }[] }[];
  /** Show the program's competition categories (with Register buttons). */
  showCategories?: boolean;
  winners?: Winners;
};

export type ProgramPage = {
  heroTitle?: string;
  /** Photo behind the navy hero. */
  heroPhoto?: string;
  summary: string;
  whatIsTitle: string;
  whatIs: string;
  overviewImage: string;
  /** Landscape overview photo (3:2) instead of portrait. */
  overviewWide?: boolean;
  /** YouTube ID; shown in place of the overview image. */
  video?: string;
  /** Color of the eyebrow, active tab and image backs. Defaults to blue. */
  accent?: "blue" | "red";
  stats: Stat[];
  preRegisterUrl?: string;
  sections: { title: string; intro: string; categories: ProgramCategory[] }[];
  photos: Photo[];
  /** Newest first. */
  events?: ProgramEvent[];
};

const CRO_2026 = "/projects/cambodia-robotics-olympiad/2026";
const FESTIVAL_2026 = "/projects/annual-stem-festivals/2026";
const WRO_REGISTER = "https://docs.google.com/forms/d/1eba2fA6SbAQKyoO2dmh4vn0II3NeloFzI7bKcOOFaJg/viewform";

export const PROGRAM_PAGES: Record<string, ProgramPage> = {
  "cambodia-robotics-olympiad": {
    heroTitle: "Cambodia Robotics Olympiad",
    summary:
      "Organised by STEMEOC, the Cambodia Robotics Olympiad is a national competition that challenges students to develop their creativity, problem-solving skills and technical knowledge in robotics. As part of the World Robot Olympiad (WRO), the competition provides qualifying teams with the opportunity to represent Cambodia on the international stage, competing alongside students from around the world at the WRO International Final, hosted in a different country each year.",
    whatIsTitle: "What is CRO?",
    whatIs:
      "The Cambodian Robotics Olympiad, proudly organized by STEMEOC, is a prestigious national competition that inspires students to push the boundaries of creativity and innovation in robotics. Participants are challenged to design, build, and program robots to solve real-world problems, offering them a unique platform to showcase their talents and skills. This exciting event features five diverse categories: RoboMission, Future Innovators, Future Engineers, Robot Sumo, and Robot Tug of War, ensuring a variety of challenges that cater to different interests and skill levels.",
    overviewImage: "/uploads/CRO-4-scaled.jpg",
    video: "whgAwFyZ8js",
    accent: "red",
    // From the CRO event recap: "over 900 visitors, including more than 200
    // students competing across the five categories".
    stats: [
      { value: "200+", label: "Students competing" },
      { value: "900+", label: "Visitors" },
      { value: "5", label: "Categories" },
    ],
    preRegisterUrl: "#programs",
    sections: [
      {
        title: "CRO Programs",
        intro:
          "National categories run by STEMEOC for Cambodian students. Teams design, build and drive their own robots in head-to-head matches.",
        categories: [
          {
            name: "Robot Tug of War",
            description: "Two robots, one rope. Build for grip, torque and balance to out-pull the other team.",
            icon: "tug",
            image: "/uploads/categories/robot-tug-of-war.jpg",
            fee: "$15 / team",
            learnMoreUrl: CRO_2026,
            registerUrl: "https://forms.gle/6fsMzwqpRxNRz1JQ7",
          },
          {
            name: "Robot Sumo Challenge",
            description: "Push your opponent out of the ring with a robot built for power and control.",
            icon: "sumo",
            image: "/uploads/categories/robot-sumo.jpg",
            fee: "$15 / team",
            learnMoreUrl: CRO_2026,
            registerUrl: "https://forms.gle/keA1m9M2AsVSaZnJ9",
          },
          {
            name: "Robot Soccer",
            description: "Robots take the pitch. Teams program strategy and teamwork to score goals.",
            icon: "soccer",
            image: "/uploads/categories/robot-soccer.jpg",
            learnMoreUrl: CRO_2026,
          },
        ],
      },
      {
        title: "WRO Programs",
        intro:
          "The international World Robot Olympiad categories. Top teams earn the chance to represent Cambodia at the WRO international final.",
        categories: [
          {
            name: "Future Innovators",
            description: "Design and build a robotics project that answers the season's theme.",
            icon: "innovator",
            image: "/uploads/categories/future-innovators.jpg",
            fee: "$30 / team",
            learnMoreUrl: CRO_2026,
            registerUrl: WRO_REGISTER,
          },
          {
            name: "Future Engineers",
            description: "Engineer an autonomous self-driving vehicle that races a changing track.",
            icon: "engineer",
            image: "/uploads/categories/future-engineers.jpg",
            fee: "$30 / team",
            learnMoreUrl: CRO_2026,
            registerUrl: WRO_REGISTER,
          },
          {
            name: "RoboMission",
            description: "Build and program a robot to complete missions on a themed game field.",
            icon: "mission",
            image: "/uploads/categories/robomission.jpg",
            fee: "$30 / team",
            learnMoreUrl: CRO_2026,
            registerUrl: WRO_REGISTER,
          },
        ],
      },
    ],
    photos: [
      { src: "/uploads/CRO-4-scaled.jpg", alt: "Guests on stage at the Cambodia Robotics Olympiad 2024" },
      { src: "/uploads/STEM-Group.jpg", alt: "Students and organizers at the Cambodia Robotics Olympiad 2024" },
      {
        src: "/uploads/707646851_1405230371650624_3445541354606307499_n.jpg",
        alt: "Cambodia Robotics Olympiad 2026 poster: Robots Meet Culture",
        contain: true,
      },
      { src: "/uploads/Announcement-scaled.png", alt: "Cambodia Robotics Olympiad 2025 poster: The Future of Robots", contain: true },
      { src: "/uploads/Workshop-1-scaled.png", alt: "CRO 2025 virtual robotics workshop: Introduction to WRO games", contain: true },
      { src: "/uploads/photo_6160988771046853618_y.jpg", alt: "Team Cambodia with the national flag at the World Robot Olympiad" },
      { src: "/uploads/events/cro-2026/stage-1.jpg", alt: "Winners on stage at the Cambodia Robotics Olympiad 2026" },
      { src: "/uploads/events/cro-2026/stage-2.jpg", alt: "Award ceremony at the Cambodia Robotics Olympiad 2026" },
      { src: "/uploads/events/cro-2026/stage-3.jpg", alt: "Award winners at the Cambodia Robotics Olympiad 2026" },
      { src: "/uploads/events/cro-2025/venue-fields.jpg", alt: "Competition fields at the Cambodia Robotics Olympiad 2025" },
      { src: "/uploads/events/cro-2025/01.jpg", alt: "Award winners at the Cambodia Robotics Olympiad 2025" },
      { src: "/uploads/events/cro-2025/03.jpg", alt: "Award winners at the Cambodia Robotics Olympiad 2025" },
      { src: "/uploads/events/cro-2024/01.jpg", alt: "Participants at the Cambodia Robotics Olympiad 2024" },
      { src: "/uploads/events/cro-2023/01.jpg", alt: "Students at WRO Cambodia 2023" },
      { src: "/uploads/events/cro-2023/roboat-team.jpg", alt: "Team Ro-Boat before WRO 2023 in Panama" },
    ],
    events: [
      {
        slug: "2026",
        hero: "/uploads/events/cro-2026/hero.webp",
        // sponsors (shared drive)
        sponsors: [
          { tier: "Venue Sponsor", items: [{ name: "AEON Mall", logo: "/uploads/partners/AEON-Mall.jpg" }] },
          { tier: "Partners", items: [{ name: "Paragon International School", logo: "/uploads/partners/home/paragon.webp" }, { name: "WESTEAM", logo: "/uploads/partners/sponsors/westeam.webp" }, { name: "AI Farm", logo: "/uploads/partners/sponsors/ai-farm.webp" }, { name: "Bright Consultant Education & Travel", logo: "/uploads/partners/sponsors/bright.webp" }, { name: "Robot Young", logo: "/uploads/partners/sponsors/robot-young.webp" }] },
        ],
        year: "2026",
        video: "whgAwFyZ8js",
        date: "5 September 2026",
        title: "Cambodia Robotics Olympiad 2026",
        venue: "AEON Mall Mean Chey, AEON Hall (1st floor)",
        summary:
          "Road to WRO 2026: the national round for the 2026 season, themed \"Robots Meet Culture\". Winners represent Cambodia at the World Robot Olympiad 2026 in Puerto Rico.",
        body: [
          "The 2026 World Robot Olympiad season asks teams how robots can help shape, protect and grow art and culture. At CRO 2026, Cambodian students put that theme to work across the national CRO categories and the international WRO categories.",
          "The competition ran from 8:00 AM to 2:00 PM at AEON Hall on the first floor of AEON Mall Mean Chey, with free entry for teachers, parents, students and the public.",
        ],
        highlights: [
          "Theme: Robots Meet Culture",
          "8:00 AM – 2:00 PM, free entry",
          "CRO categories: Robot Tug of War, Robot Sumo, Robot Soccer",
          "WRO categories: Future Innovators, Future Engineers, RoboMission",
          "Winners represent Cambodia at WRO 2026",
        ],
        // CRO&WRO2026-TeamList.pdf (STEM TEAM drive); registered teams, Robot Soccer not in the list
        stats: [
          { value: "106", label: "Registered teams" },
          { value: "5", label: "Categories" },
        ],
        participationUnit: "teams",
        participation: [
          { category: "Robot Sumo", count: 42 },
          { category: "Robot Tug of War", count: 24 },
          { category: "Future Innovators", count: 20 },
          { category: "RoboMission", count: 13 },
          { category: "Future Engineers", count: 7 },
        ],
        image: "/uploads/707646851_1405230371650624_3445541354606307499_n.jpg",
        imageContain: true,
        photos: [
          {
            src: "/uploads/707646851_1405230371650624_3445541354606307499_n.jpg",
            alt: "Cambodia Robotics Olympiad 2026 poster: Robots Meet Culture",
            contain: true,
          },
          // Photos from STEMEOC's "Congratulations, Champions!" Facebook post (story 1498164072357253).
          { src: "/uploads/events/cro-2026/stage-1.jpg", alt: "Winners lined up on the CRO 2026 stage in front of the Robots Meet Culture backdrop" },
          { src: "/uploads/events/cro-2026/stage-2.jpg", alt: "Award ceremony on the CRO 2026 stage at AEON Hall" },
          { src: "/uploads/events/cro-2026/stage-3.jpg", alt: "A winning team with their certificates on the CRO 2026 stage" },
        ],
        showCategories: true,
        winners: {
          intro:
            "The top three teams in every category and division at CRO 2026. The WRO-category winners go on to represent Cambodia at the World Robot Olympiad 2026 in Puerto Rico.",
          // The award-ceremony photos from the same Facebook post, one per winning team on stage.
          photos: Array.from({ length: 31 }, (_, i) => ({
            src: `/uploads/events/cro-2026/${String(i + 1).padStart(2, "0")}.jpg`,
            alt: "Winning students with their certificates on stage at CRO 2026",
          })),
          groups: [
            {
              category: "Robot Tug of War",
              division: "Senior",
              teams: [
                { name: "FUNAN WORRIES", place: "1st place", school: "New Gat Way International School", members: ["Thav Ban Oudom", "Chhoun Ketya"] },
                { name: "Hunter", place: "2nd place", school: "U.S.A.I.S.R.T.C", members: ["Kosal Panha", "Chea Sambath"] },
                { name: "Flying Dragon", place: "3rd place", school: "U.S.A.I.S.R.T.C", members: ["Lay Cheapav", "Try Hengsamnang"] },
              ],
            },
            {
              category: "Robot Tug of War",
              division: "Junior",
              teams: [
                { name: "KB JDM", place: "1st place", school: "U.S.A.I.S.R.T.C", members: ["Cheang Nakhim", "Vy Sereyboth"] },
                { name: "LAPEACE", place: "2nd place", school: "Dewey International School – Banteay Meanchey", members: ["Hin Vicheka", "Taing Venghong"] },
                { name: "CyborgV14", place: "3rd place", school: "Dewey International School – Banteay Meanchey", members: ["Theng Channthonarak", "Thong Chanvinlong"] },
              ],
            },
            {
              category: "Robot Sumo",
              division: "Manual Senior",
              teams: [
                { name: "John Sumo", place: "1st place", school: "U.S.A.I.S.R.T.C", members: ["Pel Chetra", "Peou Pichvireakboth"] },
                { name: "Champion Calling", place: "2nd place", school: "Happy Chandara School", members: ["Tharn Channdy", "Nam Raksa"] },
                { name: "Sumo Nova", place: "3rd place", school: "Happy Chandara School", members: ["Choun Zana", "Pho Khemary"] },
              ],
            },
            {
              category: "Robot Sumo",
              division: "Manual Junior",
              teams: [
                { name: "SSE sumo titans", place: "1st place", school: "Super Student Education Cambodian School", members: ["Vong KeangAnn", "Khun Bunmeng"] },
                { name: "June Engine", place: "2nd place", school: "Paragon International School", members: ["Yu Hao", "Aliyeva Rabia"] },
                { name: "GOLDEN TITAN ATTACK", place: "3rd place", school: "Super Student Education Cambodian School", members: ["Sieng Chunhung", "Born Vila"] },
              ],
            },
            {
              category: "Robot Sumo",
              division: "Auto Senior",
              teams: [
                { name: "Seksaa Tech 03", place: "1st place", school: "Seksaa Tech Academy", members: ["Chanrathanak Horn", "Sopanha HORN"] },
                { name: "HANUMAN", place: "2nd place", members: ["Chhun Chandara", "Khy Liseam"] },
                { name: "Cute_Puppy_is_Back", place: "3rd place", school: "Dewey International School – Banteay Meanchey", members: ["Sot Peseth", "Tann Seang Hong"] },
              ],
            },
            {
              category: "Robot Sumo",
              division: "Auto Junior",
              teams: [
                { name: "Titanpush", place: "1st place", school: "Seksaa Tech Academy", members: ["Wenxing LEAP", "SoVichet LIM"] },
                { name: "The Strongest", place: "2nd place", school: "Seksaa Tech Academy", members: ["Sokseriputhisak CHHORN", "Virakcheat Sar"] },
                { name: "Seksaa Tech 02", place: "3rd place", school: "Seksaa Tech Academy", members: ["Norakvithia PHEAV", "Panhareach LAY"] },
              ],
            },
            {
              category: "Future Engineers",
              teams: [
                { name: "IriSight", place: "1st place", school: "American University of Phnom Penh", members: ["Ponlork Ponita", "Taing Muyleang", "Luy Kimchour"] },
                { name: "Bubblegum", place: "2nd place", school: "Northbridge International School Cambodia", members: ["Wu Zhihao", "Tieng Visott", "Ye Zeyu (Justin)"] },
                { name: "Compass", place: "3rd place", school: "American University of Phnom Penh", members: ["Yeong Vechakasy Sothon", "Be Naro", "Art Oudom"] },
              ],
            },
            {
              category: "RoboMission",
              division: "Senior",
              teams: [
                { name: "Titanicans", place: "1st place", members: ["Koeum Sokoan", "Run Sreytoich"] },
                { name: "Infin8ty", place: "2nd place", school: "Jay Pritzker Academy", members: ["Mann Mali", "San Soputhi", "Houw Sreyneang"] },
                { name: "Hydro", place: "3rd place", school: "Jay Pritzker Academy", members: ["Son Kanha", "Sim Sereyroattana", "Nyoy Sok Dannet"] },
              ],
            },
            {
              category: "RoboMission",
              division: "Junior",
              teams: [
                { name: "Kango", place: "1st place", members: ["Kim Mondol", "Chea Ratha"] },
                { name: "Aqua", place: "2nd place", members: ["Thy ChanMonyVachana", "Seyha Jaennary"] },
                { name: "Zenith", place: "3rd place", school: "Jay Pritzker Academy", members: ["Soatsan Gau Kannika", "Lim Muy Heang", "Hon Sokmeas"] },
              ],
            },
            {
              category: "Future Innovators",
              division: "Senior",
              teams: [
                { name: "Tri-Insight", place: "1st place", school: "The Methodist School of Cambodia", members: ["Mengthai Sarah", "Kuch Kimlong", "Chem Ratanak"] },
                { name: "Luminous Innovators", place: "2nd place", school: "Jay Pritzker Academy", members: ["Siep Sanny", "Yip Kolyan", "Rek Youbin"] },
                { name: "Vestige", place: "3rd place", school: "NGS Preah Sisowath High School", members: ["Lyhout Khay", "Arunvichit Heng", "Prithybandit Sum"] },
              ],
            },
            {
              category: "Future Innovators",
              division: "Junior",
              teams: [
                { name: "River Guardians", place: "1st place", school: "Sovannaphumi School", members: ["Leanghak Sy", "Chhaysing Ung", "Sengpheng Chan"] },
                { name: "Temple Guardian AI", place: "2nd place", school: "Sovannaphumi School – Steung Meanchey 1 Campus", members: ["Try Pichsamphie", "Dara Pagnaboth", "Rattanak Ahnghayuth"] },
                { name: "Young Tech Innovators", place: "3rd place", school: "Sovannaphumi School – Steung Meanchey 1 Campus", members: ["Lim Panhabo", "Sok Sihareach", "Hun Chansothida"] },
              ],
            },
            {
              category: "Future Innovators",
              division: "Elementary",
              teams: [
                { name: "AUPP Emeralds", place: "1st place", school: "American University of Phnom Penh (AUPP) Foxcroft – Primary School", members: ["Khut Khemavatey", "Long Naleeya", "Ly Serey Leakhena"] },
                { name: "AUPP Dragons", place: "2nd place", school: "American University of Phnom Penh (AUPP) Foxcroft – Primary School", members: ["Lor Kaingoun", "Lambrechts Leopaul Ferdinand Ocean", "Aing Sereyputhirith"] },
                { name: "AUPP Sharks", place: "3rd place", school: "American University of Phnom Penh (AUPP) Foxcroft – Primary School", members: ["Thay Yuthyka Skyler", "Blanche Felix Casey"] },
              ],
            },
          ],
        },
      },
      {
        slug: "2025",
        // sponsors (sponsor sheet)
        sponsors: [
          { tier: "Partners", items: [{ name: "MYTEB", logo: "/uploads/partners/sponsors/myteb.webp" }, { name: "AI Farm", logo: "/uploads/partners/sponsors/ai-farm.webp" }, { name: "SnoopEdu", logo: "/uploads/partners/sponsors/snoopedu.webp" }] },
        ],
        year: "2025",
        video: "wSe7v2gOx8k",
        date: "6 September 2025",
        title: "Cambodia Robotics Olympiad 2025",
        venue: "AEON Mall Mean Chey, AEON Hall (1st floor)",
        summary:
          "Road to the World Stage: the 2025 national round. Top teams earned places at the World Robot Olympiad International Final in Singapore, 26–28 November 2025.",
        body: [
          "Registration for CRO 2025 opened on 20 June 2025 as the road to WRO 2025. To help new teams get started, STEMEOC ran a free online workshop in July introducing the WRO game formats.",
          "The national round took place on 6 September 2025, from 8:00 AM to 4:00 PM at AEON Hall, AEON Mall Mean Chey, with free entry for everyone. Winners were announced on 11 September and went on to represent Cambodia at the WRO International Final in Singapore.",
        ],
        highlights: [
          "Registration opened 20 June 2025",
          "Free online workshop in July: Introduction to WRO games",
          "8:00 AM – 4:00 PM, free entry",
          "Winners announced 11 September 2025",
          "WRO International Final: Singapore, 26–28 November 2025",
        ],
        // CRO 2025 Report (STEM TEAM drive)
        stats: [
          { value: "624", label: "Participants" },
          { value: "79", label: "Teams" },
          { value: "32", label: "Schools & universities" },
          { value: "25", label: "Winning teams" },
        ],
        participationUnit: "people",
        participation: [
          { category: "WRO categories", count: 102 },
          { category: "National categories", count: 71 },
          { category: "VEX IQ", count: 14 },
        ],
        image: "/uploads/events/cro-2025/01.jpg",
        photos: [
          { src: "/uploads/events/cro-2025/venue-stage.jpg", alt: "The CRO 2025 stage set up at AEON Hall, AEON Mall Mean Chey" },
          { src: "/uploads/events/cro-2025/venue-trophies.jpg", alt: "Trophies waiting for the CRO 2025 winners" },
          { src: "/uploads/events/cro-2025/venue-fields.jpg", alt: "Competition fields ready for CRO 2025" },
          { src: "/uploads/Announcement-scaled.png", alt: "Cambodia Robotics Olympiad 2025 poster: The Future of Robots", contain: true },
          { src: "/uploads/Workshop-1-scaled.png", alt: "CRO 2025 virtual robotics workshop: Introduction to WRO games", contain: true },
        ],
        winners: {
          intro:
            "The winning teams in the WRO categories, as announced by STEMEOC on 11 September 2025. They went on to represent Cambodia at the WRO International Final in Singapore.",
          photos: [1, 2, 3, 4, 5, 6].map((n) => ({
            src: `/uploads/events/cro-2025/0${n}.jpg`,
            alt: "Winning team with their certificates on stage at CRO 2025",
          })),
          groups: [
            {
              category: "Future Engineers",
              teams: [
              { name: "Baymax Motion", school: "American University of Phnom Penh", members: ["CHHUN Paulen", "CHAMROEUN Vireakpanha", "HENG Bunkheang"] },
              { name: "Snoopy", school: "American University of Phnom Penh", members: ["Leangheng Vongchhayyuth", "Sreng Kimroathpiseth", "Bunchhoeun Rattanakboth"] },
              ],
            },
            {
              category: "Future Innovators",
              division: "Elementary",
              teams: [
              { name: "The Bright Lights", school: "Bluebird British International School", members: ["VATH Densopanhawath", "VANN Thanasihapissott", "SARIM Nadi Virakpich"] },
              { name: "Circuit Cleaners", school: "Bluebird British International School", members: ["PRAK Sakda", "KHOEM Nguon Sreng"] },
              { name: "Blue Gears", school: "Bluebird British International School", members: ["PHEAK Felix", "CHAN Kosomak Molly", "HOM Leena"] },
              ],
            },
            {
              category: "Future Innovators",
              division: "Senior",
              teams: [
              { name: "Charlie Brown", school: "AUPP High School Foxcroft Academy", members: ["Sophea Vitian", "Bun VanBen", "Sok Heng"] },
              { name: "Poweris", school: "Methodist School of Cambodia", members: ["Linlyka Aok", "Sarah Mengthai"] },
              { name: "AngkorBot", school: "Methodist School of Cambodia", members: ["Panha Aok", "Raksa Sopheakrath"] },
              ],
            },
            {
              category: "RoboMission",
              division: "Junior",
              teams: [
              { name: "WebWarrior", school: "Neeson Cripps Academy", members: ["Thann Bee", "Khann Vanny", "Nov Rady"] },
              { name: "Astrobots", school: "Neeson Cripps Academy", members: ["គីម មណ្ឌល", "Pheap Khemarak", "Van Sovansophal"] },
              { name: "LPNR Robotics", school: "Hor Namhong Preynhea High School", members: ["Phan Punhaphinihar", "Ly Soklang", "Kol Sovanpanha"] },
              ],
            },
            {
              category: "RoboMission",
              division: "Senior",
              teams: [
              { name: "Miracle", school: "Tomorrow Academy", members: ["Mao Phearun", "Chantha Darayuth"] },
              { name: "Black Jack Prime", school: "Neeson Cripps Academy", members: ["Samoeurn Sambath", "Sok Saran Chandavid", "Pu Leakena"] },
              { name: "Aqua", school: "Jay Pritzker Academy", members: ["Buey Chanry", "Seyha Jaennary"] },
              ],
            },
          ],
        },
      },
      {
        slug: "2024",
        // sponsors (sponsor sheet)
        sponsors: [
          { tier: "Gold Sponsor", items: [{ name: "Smart Axiata", logo: "/uploads/partners/sponsors/smart.webp" }] },
          { tier: "Venue Sponsor", items: [{ name: "AEON Mall Mean Chey", logo: "/uploads/partners/AEON-Mall.jpg" }] },
          { tier: "Partners", items: [{ name: "KILAT Events", logo: "/uploads/partners/sponsors/kilat.webp" }, { name: "Talik", logo: "/uploads/partners/sponsors/talik.webp" }, { name: "Tribal", logo: "/uploads/partners/sponsors/tribal.webp" }, { name: "MYTEB", logo: "/uploads/partners/sponsors/myteb.webp" }, { name: "V-Media", logo: "/uploads/partners/sponsors/v-media.webp" }, { name: "E-Penh", logo: "/uploads/partners/sponsors/e-penh.webp" }, { name: "Paragon Education", logo: "/uploads/partners/home/paragon.webp" }, { name: "AI Farm", logo: "/uploads/partners/sponsors/ai-farm.webp" }, { name: "SnoopEdu", logo: "/uploads/partners/sponsors/snoopedu.webp" }] },
        ],
        hero: "/uploads/events/cro-2024/hero.webp",
        year: "2024",
        video: "Ouj-iHiXBrQ",
        date: "14 September 2024",
        venue: "AEON Mall Mean Chey (1st floor)",
        title: "Cambodia Robotics Olympiad 2024",
        summary:
          "More than 200 students competed across five categories in front of over 900 visitors. Winners represented Cambodia at WRO 2024 in İzmir, Türkiye.",
        body: [
          "Under the theme \"Earth Allies\", CRO 2024 brought more than 200 students together to compete in RoboMission, Future Innovators, Future Engineers, Robot Sumo and Robot Soccer, watched by over 900 visitors. The event was supported by the Ministry of Education, Youth and Sport and the Ministry of Environment.",
          "Alongside the competition, a Robotics Expo, the ECO-STEM Academy and an Interactive Zone gave visitors hands-on activities and the chance to meet professionals and companies working in robotics.",
          "Two AUPP High School teams went on to represent Cambodia at the WRO 2024 International Final at Fuar İzmir, Türkiye, among 85 countries. Team Charlie Brown placed 21st of 48 countries in Future Innovators Senior, and Team Snoopy placed 28th of 50 in Future Engineers.",
        ],
        highlights: [
          "Theme: Earth Allies",
          "Five categories: RoboMission, Future Innovators, Future Engineers, Robot Sumo, Robot Soccer",
          "Robotics Expo, ECO-STEM Academy and Interactive Zone",
          "WRO 2024 International Final: İzmir, Türkiye, 28–30 November 2024",
          "Team Charlie Brown: 21st of 48 in Future Innovators Senior",
          "Team Snoopy: 28th of 50 in Future Engineers",
        ],
        stats: [
          { value: "200+", label: "Students competing" },
          { value: "900+", label: "Visitors" },
          { value: "5", label: "Categories" },
        ],
        image: "/uploads/events/cro-2024/01.jpg",
        photos: [
          { src: "/uploads/events/cro-2024/02.jpg", alt: "Partners receiving certificates at the Cambodia Robotics Olympiad 2024" },
          { src: "/uploads/CRO-4-scaled.jpg", alt: "Guests on stage at the Cambodia Robotics Olympiad 2024" },
          { src: "/uploads/STEM-Group.jpg", alt: "Students and organizers at the Cambodia Robotics Olympiad 2024" },
        ],
        winners: {
          intro:
            "AUPP High School–Foxcroft Academy took three first places, and six of its Grade 11 students went on to represent Cambodia at WRO 2024 in İzmir, Türkiye.",
          photos: [{ src: "/uploads/events/cro-2024/01.jpg", alt: "Award winners with their medals and certificates at CRO 2024" }],
          groups: [
            { category: "Robot Soccer", division: "Senior", teams: [{ school: "AUPP High School–Foxcroft Academy", place: "1st place" }] },
            { category: "Future Innovators", teams: [{ school: "AUPP High School–Foxcroft Academy", place: "1st place" }] },
            { category: "Future Engineers", teams: [{ school: "AUPP High School–Foxcroft Academy", place: "1st place" }] },
          ],
        },
      },
      {
        // WRO Cambodia 2023 - Winners.docx + Winners 17th ACSF & WRO 2023.docx (STEM TEAM drive)
        slug: "2023",
        year: "2023",
        date: "16 September 2023",
        title: "WRO Cambodia 2023",
        venue: "CamTech University",
        summary:
          "The Cambodia round of the World Robot Olympiad 2023, where teams competed in Future Innovators, Future Engineers and RoboMission.",
        body: [
          "STEMEOC's 2023 national robotics round ran as WRO Cambodia at CamTech University, with teams competing across the three WRO categories in elementary, junior and senior divisions.",
          "Team Ro-Boat from AUPP High School–Foxcroft Academy, winners of the senior Future Innovators category, built and tested their robot at CamTech before flying out to represent Cambodia at the WRO 2023 International Final in Panama, where they won the Best Start-up Idea Award.",
        ],
        highlights: [
          "Theme: Connecting the World",
          "WRO categories: Future Innovators, Future Engineers, RoboMission",
          "Elementary, junior and senior divisions",
          "Team Ro-Boat: Best Start-up Idea Award at the WRO 2023 International Final, Panama",
        ],
        image: "/uploads/events/cro-2023/01.jpg",
        // Team Ro-Boat - WRO International Round 2023 + WRO 2023 Winners - Panama folders (STEM TEAM drive)
        photos: [
          { src: "/uploads/events/cro-2023/panama-award.jpg", alt: "Team Ro-Boat on stage with the Cambodian flag at the WRO 2023 International Final in Panama" },
          { src: "/uploads/events/cro-2023/panama-booth.jpg", alt: "Team Ro-Boat at their booth at the WRO 2023 International Final in Panama" },
          { src: "/uploads/events/cro-2023/roboat-team.jpg", alt: "Team Ro-Boat and their mentors with the finished robot at CamTech" },
          { src: "/uploads/events/cro-2023/roboat-build-1.jpg", alt: "Team Ro-Boat programming their robot before the WRO 2023 final" },
          { src: "/uploads/events/cro-2023/roboat-build-2.jpg", alt: "A Team Ro-Boat member assembling the robot's frame" },
          { src: "/uploads/events/cro-2023/roboat-departure.jpg", alt: "Team Ro-Boat at the airport, leaving for the WRO 2023 final in Panama" },
        ],
        winners: {
          // WRO 2023 - Winners photo folder (STEM TEAM drive)
          photos: Array.from({ length: 11 }, (_, i) => ({
            src: `/uploads/events/cro-2023/${String(i + 1).padStart(2, "0")}.jpg`,
            alt: "Winning team with their medals and certificates on stage at WRO Cambodia 2023",
          })),
          groups: [
            {
              category: "Future Innovators",
              division: "Senior",
              teams: [
                { name: "Ro-Boat", place: "1st place", school: "AUPP High School–Foxcroft Academy", members: ["Sam Vatanak", "Sreng Chhayly", "Te Senglong"] },
                { name: "Cloud-Teach", place: "2nd place", members: ["Sothea Panhaseth", "Pech Sovannroth"] },
                { name: "Emperor", place: "3rd place", school: "Happy Chandara School", members: ["Heng LimHeang", "Kong Socheat", "Lann Lapi"] },
              ],
            },
            {
              category: "Future Innovators",
              division: "Junior",
              teams: [{ name: "Plan Tech", place: "1st place", members: ["Soung Sereykol", "Tech Puthearath"] }],
            },
            {
              category: "Future Innovators",
              division: "Elementary",
              teams: [{ name: "Tidy Boat", place: "1st place", members: ["Hun Heng Kimlong", "Cheng Vachan Marian", "Mey Monipanha"] }],
            },
            {
              category: "Future Engineers",
              division: "Senior",
              teams: [{ name: "Inventronix", place: "1st place", members: ["Tann Sunlay", "Mey Sophearith"] }],
            },
            {
              category: "RoboMission",
              division: "Senior",
              teams: [
                { name: "Never Gonna Lego", place: "1st place", school: "Canadian International School", members: ["Greyson", "Luca"] },
                { name: "Angkorian", place: "2nd place", school: "Neeson Cripps Academy", members: ["Suon Sokchea", "Ol Sreynin"] },
                { name: "Aeries", place: "3rd place", members: ["San Lida", "Chheav Sotsokhphavy", "Hong Malen"] },
              ],
            },
            {
              category: "RoboMission",
              division: "Junior",
              teams: [
                { name: "Titan JSS", place: "1st place", members: ["Siewling Im", "Jing Jing Ngau", "Sanika Eang"] },
                { name: "Hydro", place: "2nd place", members: ["Son Kanya", "Sim Srey Roattana", "Sok Dannet"] },
                { name: "Bot Tonix", place: "3rd place", members: ["Sak Kenchankaklika", "Chorn Sereyvicharaday", "Sim Sereyroattanak"] },
              ],
            },
          ],
        },
      },
    ],
  },

  "annual-stem-festivals": {
    heroTitle: "Annual Cambodia STEM Festival",
    summary:
      "Cambodia’s largest student exhibition of science, technology, engineering and mathematics (STEM). Each year, the festival brings together thousands of students, families and schools to showcase student-led projects, participate in competitions and engage in interactive workshops and educational activities.",
    whatIsTitle: "What is the Cambodia STEM Festival?",
    whatIs:
      "The Annual Cambodia STEM Festival is a national platform for celebrating student innovation, encouraging scientific exploration and promoting greater engagement with STEM education. The festival brings together students, educators, industry professionals and the wider community to explore the possibilities of science and technology.\n\nCentred on a different theme each year, the festival offers a diverse range of activities, including student project exhibitions, STEM performances, art competitions, interactive workshops, dedicated Robotics and ECO-STEM Zones, a STEAM Career Fair and a Children’s Corner.\n\nFree to attend and open to everyone, the festival reflects our commitment to making STEM education accessible and engaging for all.",
    overviewImage: "/uploads/events/festival-2025/04.jpg",
    stats: [
      { value: "13,270", label: "Visitors in 2026" },
      { value: "200+", label: "Student projects" },
      { value: "1,000+", label: "Art projects" },
    ],
    sections: [
      {
        title: "Key Programmes and Activities",
        intro: "Each festival offers a diverse range of educational and interactive activities designed to engage students, schools and the wider community in STEM exploration and learning.",
        categories: [
          {
            name: "STEM Project Exhibition",
            description: "Students from schools across Cambodia build and present their own projects, from model cities to working machines.",
            icon: "innovator",
            image: "/uploads/events/festival-2025/06.jpg",
            learnMoreUrl: FESTIVAL_2026,
          },
          {
            name: "STEM Performances",
            description: "Students perform creative shows on stage inspired by the festival's theme.",
            icon: "mission",
            image: "/uploads/events/festival-2025/01.jpg",
            learnMoreUrl: FESTIVAL_2026,
          },
          {
            name: "Primary School Art Contest",
            description: "Grades 1 to 6 draw and paint the festival's theme, with results announced at the festival.",
            icon: "engineer",
            image: "/uploads/events/festival-2026/02.jpg",
            learnMoreUrl: FESTIVAL_2026,
          },
          {
            name: "Quizzes and Games",
            description: "Fun quizzes and challenges where students test their knowledge and win prizes.",
            icon: "sumo",
            image: "/uploads/events/festival-2025/05.jpg",
            learnMoreUrl: FESTIVAL_2026,
          },
        ],
      },
    ],
    photos: [
      { src: "/uploads/STEMFest2026-49.jpg", alt: "Crowds at the Annual Cambodia STEM Festival 2026" },
      { src: "/uploads/unnamed-scaled.png", alt: "STEM Festival 2026 poster: Patterns and Programming", contain: true },
      { src: "/uploads/download-11.jpg", alt: "Primary School Art Contest poster for CamSTEMFest 2026", contain: true },
      { src: "/uploads/download-12.jpg", alt: "Call for sponsors and partners of CamSTEMFest 2026", contain: true },
      { src: "/uploads/ACSF-Logo-4.png", alt: "Logo of the 18th Annual Cambodia STEM Festival", contain: true },
      { src: "/uploads/events/festival-2026/01.jpg", alt: "Opening of the Cambodia STEM Festival 2026: Patterns and Programming" },
      { src: "/uploads/events/festival-2026/02.jpg", alt: "Students at the art contest wall, Cambodia STEM Festival 2026" },
      { src: "/uploads/events/festival-2026/03.jpg", alt: "Speech at the Cambodia STEM Festival 2026" },
      { src: "/uploads/events/festival-2025/01.jpg", alt: "Opening ceremony of the Cambodia STEM Festival 2025: Designing Sustainable Cities" },
      { src: "/uploads/events/festival-2025/04.jpg", alt: "Guests visiting a student model city at the Cambodia STEM Festival 2025" },
      { src: "/uploads/events/festival-2025/05.jpg", alt: "Students in the audience at the Cambodia STEM Festival 2025" },
      { src: "/uploads/events/festival-2025/06.jpg", alt: "Crowds at the project exhibition, Cambodia STEM Festival 2025" },
      { src: "/uploads/events/festival-2025/07.jpg", alt: "Visitors at a student project, Cambodia STEM Festival 2025" },
      { src: "/uploads/events/festival-2025/08.jpg", alt: "Guests talking with students, Cambodia STEM Festival 2025" },
      { src: "/uploads/events/festival-2024/01.jpg", alt: "Students at the Cambodia STEM Festival 2024" },
    ],
    events: [
      {
        slug: "2026",
        hero: "/uploads/events/festival-2026/hero.webp",
        // sponsors (shared drive)
        sponsors: [
          { tier: "Supported by", items: [{ name: "Ministry of Education, Youth and Sport", logo: "/uploads/partners/home/moeys.webp" }, { name: "Ministry of Environment", logo: "/uploads/partners/home/moe.webp" }, { name: "Ministry of Industry, Science, Technology & Innovation", logo: "/uploads/partners/home/misti.webp" }, { name: "Phnom Penh Teacher Education College", logo: "/uploads/partners/PTC.png" }] },
          { tier: "Platinum Sponsor", items: [{ name: "Thanks Carbon", logo: "/uploads/partners/sponsors/thanks-carbon.webp" }] },
          { tier: "Silver Sponsor", items: [{ name: "Green Carbon", logo: "/uploads/partners/sponsors/green-carbon.webp" }] },
          { tier: "Partners", items: [{ name: "Paragon International University", logo: "/uploads/partners/sponsors/paragon-iu.webp" }, { name: "American University of Phnom Penh", logo: "/uploads/partners/home/aupp.webp" }, { name: "MYTEB", logo: "/uploads/partners/sponsors/myteb.webp" }, { name: "Tunsai", logo: "/uploads/partners/sponsors/tunsai.webp" }, { name: "WESTEAM", logo: "/uploads/partners/sponsors/westeam.webp" }, { name: "Sisters of Code", logo: "/uploads/partners/sponsors/sisters-of-code.webp" }, { name: "SIPAR", logo: "/uploads/partners/sponsors/sipar.webp" }, { name: "Mind Books", logo: "/uploads/partners/sponsors/mind-books.webp" }, { name: "Bright Consultant Education & Travel", logo: "/uploads/partners/sponsors/bright.webp" }, { name: "New Gateway International School", logo: "/uploads/partners/sponsors/new-gateway.webp" }, { name: "Domrey Mother & Child Clinic", logo: "/uploads/partners/sponsors/domrey.webp" }, { name: "Lewis Fong Tennis – The KK Biz", logo: "/uploads/partners/sponsors/lewis-fong.webp" }, { name: "Educational Broadcasting Cambodia (EBC)", logo: "/uploads/partners/sponsors/ebc.webp" }] },
          { tier: "F&B Vendors", items: [{ name: "Krong Cafe", logo: "/uploads/partners/sponsors/krong-cafe.webp" }, { name: "Eagle Specialty Coffee", logo: "/uploads/partners/sponsors/eagle-coffee.webp" }, { name: "Heeretea", logo: "/uploads/partners/sponsors/heeretea.webp" }, { name: "KaoCup", logo: "/uploads/partners/sponsors/kaocup.webp" }, { name: "Slerk Krey", logo: "/uploads/partners/sponsors/slerk-krey.webp" }] },
        ],
        year: "2026",
        video: "NKvKym71_o0",
        date: "7 February 2026",
        title: "Annual Cambodia STEM Festival 2026",
        venue: "The Premier Centre Sen Sok, Halls D, E, F & G",
        summary:
          "Themed \"Patterns and Programming: Discovering Math, Games, and Creativity through STEM\". 13,270 students, educators, families and visitors from 81 schools came through the doors.",
        body: [
          "The 2026 festival explored the theme \"Patterns and Programming: Discovering Math, Games, and Creativity through STEM\". Students from schools across the country showcased projects, competed in challenges and took part in STEM initiatives across four halls of The Premier Centre Sen Sok.",
          "Schools and students could take part in three ways: the STEM Project Exhibition, STEM Performances, and the Primary School Art Contest. The art contest, themed \"The Art of Patterns: Tessellations\", had two divisions (grades 1–3 and grades 4–6), with A3 individual entries due on 23 January and results announced at the festival.",
          "Entry was free for schools, families, students, ministries, private-sector partners, NGOs and the general public.",
        ],
        highlights: [
          "338 STEM projects and 531 art posters on display",
          "Robotics, ECO-STEM, interactive learning and kids zones",
          "STEAM Career Fair",
          "Performances, quizzes and competitions",
          "Primary School Art Contest: \"The Art of Patterns: Tessellations\"",
        ],
        // ACSF 2026 Report (STEM TEAM drive)
        stats: [
          { value: "13,270", label: "Attendees" },
          { value: "81", label: "Schools" },
          { value: "338", label: "STEM projects" },
          { value: "531", label: "Art posters" },
        ],
        participationUnit: "people",
        participation: [
          { category: "Students", count: 7000 },
          { category: "Parents & visitors", count: 4500 },
          { category: "Exhibitors & supervisors", count: 1080 },
          { category: "Partners & sponsors", count: 250 },
          { category: "STEM performers", count: 210 },
          { category: "Volunteers & team", count: 130 },
          { category: "Online registrations", count: 100 },
        ],
        image: "/uploads/unnamed-scaled.png",
        imageContain: true,
        photos: [
          { src: "/uploads/events/festival-2026/01.jpg", alt: "Guests on stage at the opening of the STEM Festival 2026" },
          { src: "/uploads/events/festival-2026/02.jpg", alt: "Students with their tessellation artwork at the STEM Festival 2026" },
          { src: "/uploads/events/festival-2026/03.jpg", alt: "A speaker at the opening of the STEM Festival 2026" },
          { src: "/uploads/events/festival-2026/04.jpg", alt: "A student speaker at the STEM Festival 2026" },
          { src: "/uploads/STEMFest2026-49.jpg", alt: "Crowds at the Annual Cambodia STEM Festival 2026" },
          { src: "/uploads/unnamed-scaled.png", alt: "STEM Festival 2026 poster: Patterns and Programming", contain: true },
          { src: "/uploads/download-11.jpg", alt: "Primary School Art Contest poster for CamSTEMFest 2026", contain: true },
          { src: "/uploads/download-12.jpg", alt: "Call for sponsors and partners of CamSTEMFest 2026", contain: true },
        ],
      },
      {
        slug: "2025",
        // sponsors (shared drive)
        sponsors: [
          { tier: "Supported by", items: [{ name: "Ministry of Environment", logo: "/uploads/partners/home/moe.webp" }, { name: "Ministry of Education, Youth and Sport", logo: "/uploads/partners/home/moeys.webp" }, { name: "Ministry of Industry, Science, Technology & Innovation", logo: "/uploads/partners/home/misti.webp" }, { name: "Ministry of Land Management, Urban Planning and Construction", logo: "/uploads/partners/sponsors/mlupc.webp" }] },
          { tier: "Diamond Sponsor", items: [{ name: "British Embassy Phnom Penh", logo: "/uploads/partners/British-Embassy.png" }] },
          { tier: "Platinum Sponsor", items: [{ name: "Ministry of Environment", logo: "/uploads/partners/home/moe.webp" }] },
          { tier: "Gold Sponsor", items: [{ name: "Smart Axiata", logo: "/uploads/partners/sponsors/smart.webp" }] },
          { tier: "Partners", items: [{ name: "Paragon Education", logo: "/uploads/partners/home/paragon.webp" }, { name: "KILAT Events", logo: "/uploads/partners/sponsors/kilat.webp" }, { name: "MYTEB", logo: "/uploads/partners/sponsors/myteb.webp" }, { name: "SparkX Academy", logo: "/uploads/partners/sponsors/sparkx.webp" }, { name: "SnoopEdu", logo: "/uploads/partners/sponsors/snoopedu.webp" }, { name: "SIPAR", logo: "/uploads/partners/sponsors/sipar.webp" }, { name: "AUPP Leager Academy", logo: "/uploads/partners/home/aupp.webp" }, { name: "V-Media", logo: "/uploads/partners/sponsors/v-media.webp" }, { name: "Bright Consultant Education & Travel", logo: "/uploads/partners/sponsors/bright.webp" }, { name: "CocoFarm", logo: "/uploads/partners/sponsors/cocofarm.webp" }] },
        ],
        year: "2025",
        video: "0qBF2vCrlmA",
        date: "8 February 2025",
        title: "Annual Cambodia STEM Festival 2025",
        venue: "The Premier Centre Sen Sok, Halls A, B, C & D",
        summary:
          "Themed \"Designing Sustainable Cities\": students, schools, officials and partners explored how STEM can build greener cities.",
        body: [
          "The 2025 festival took the theme \"Designing Sustainable Cities\", asking students how science, technology, engineering and math can shape cleaner, greener places to live.",
          "Guests of honour and partners toured the student project exhibition across four halls of The Premier Centre Sen Sok, alongside talks on stage and halls full of students and families.",
        ],
        highlights: ["Theme: Designing Sustainable Cities", "Student project exhibition", "Opening ceremony and talks from officials and partners"],
        image: "/uploads/events/festival-2025/02.jpg",
        photos: [1, 3, 4, 5, 6, 7, 8].map((n) => ({
          src: `/uploads/events/festival-2025/0${n}.jpg`,
          alt: "At the Annual Cambodia STEM Festival 2025",
        })),
      },
      {
        slug: "2024",
        // sponsors (sponsor sheet)
        sponsors: [
          { tier: "Supported by", items: [{ name: "Ministry of Education, Youth and Sport", logo: "/uploads/partners/home/moeys.webp" }, { name: "Ministry of Environment", logo: "/uploads/partners/home/moe.webp" }, { name: "Ministry of Industry, Science, Technology & Innovation", logo: "/uploads/partners/home/misti.webp" }] },
          { tier: "Gold Sponsors", items: [{ name: "Ministry of Environment", logo: "/uploads/partners/home/moe.webp" }, { name: "Smart Axiata", logo: "/uploads/partners/sponsors/smart.webp" }] },
          { tier: "Partners", items: [{ name: "Paragon Education", logo: "/uploads/partners/home/paragon.webp" }, { name: "Paragon International University", logo: "/uploads/partners/sponsors/paragon-iu.webp" }, { name: "Khmer Enterprise", logo: "/uploads/partners/sponsors/khmer-enterprise.webp" }, { name: "KILAT Events", logo: "/uploads/partners/sponsors/kilat.webp" }, { name: "Social Compass", logo: "/uploads/partners/sponsors/social-compass.webp" }] },
          { tier: "Media Partners", items: [{ name: "Tribal", logo: "/uploads/partners/sponsors/tribal.webp" }, { name: "8Teen Production", logo: "/uploads/partners/sponsors/8teen.webp" }, { name: "National Radio of Cambodia (RNK)", logo: "/uploads/partners/sponsors/radio-cambodia.webp" }] },
          { tier: "In-kind Sponsors", items: [{ name: "AEON Mall", logo: "/uploads/partners/AEON-Mall.jpg" }, { name: "E-Penh", logo: "/uploads/partners/sponsors/e-penh.webp" }, { name: "Central Hospital", logo: "/uploads/partners/sponsors/central-hospital.webp" }] },
        ],
        year: "2024",
        video: "XkeGbH6NbQQ",
        date: "10–11 May 2024",
        title: "Annual Cambodia STEM Festival 2024",
        venue: "AEON Mall Mean Chey",
        summary:
          "The 18th festival: green innovation and sustainability, with more than 200 student projects, 5,000+ visiting students and 8,000+ members of the public.",
        body: [
          "The 18th festival put green innovation and sustainability at its heart. It was organized by STEMEOC and STEAM Cambodia with the endorsement of the Ministry of Environment, the Ministry of Education, Youth and Sport, and the Ministry of Industry, Science, Technology & Innovation.",
          "Students presented projects on renewable energy, waste management, biodiversity conservation and sustainable agriculture. More than 200 student projects were joined by 550 art pieces and over 30 STEM performances.",
          "The first day drew a record crowd of more than 5,000 visiting students, and more than 8,000 members of the public joined over the weekend. By committing to eco-friendly practices, the festival also avoided more than 10,000 single-use plastic items, from bottles and cups to straws.",
        ],
        highlights: [
          "Theme: green innovation and sustainability",
          "Co-organized with STEAM Cambodia",
          "Endorsed by three ministries",
        ],
        stats: [
          { value: "200+", label: "Student projects" },
          { value: "8,000+", label: "Public visitors" },
          { value: "10,000+", label: "Plastic items avoided" },
        ],
        image: "/uploads/events/festival-2024/01.jpg",
        photos: [{ src: "/uploads/ACSF-Logo-4.png", alt: "Logo of the 18th Annual Cambodia STEM Festival", contain: true }],
      },
      {
        slug: "2023",
        year: "2023",
        video: "Y4rrgeBw9SY",
        date: "24–25 February 2023",
        title: "Annual Cambodia STEM Festival 2023",
        venue: "The Premier Centre Sen Sok, Halls F & G",
        summary:
          "The 17th festival: two days of creative student projects from schools across Cambodia, alongside STEM Sisters, robotics, Soap Up and Beat Plastic activities.",
        image: "/uploads/events/festival-2023/poster.jpg",
        imageContain: true,
        body: [
          "At the 17th festival, held at The Premier Centre Sen Sok under the theme \"Cambodia 4.0\", students from 24 schools showcased 207 projects in science, technology, engineering, arts and mathematics. With support from the Ministry of Education, Youth and Sport, more than 2,500 public school students were brought to the venue by bus.",
          "Visitors tried XR/VR, drones, 3D printing, robotics and AI first hand, joined STEM Talks on careers, aviation, robotics and the environment, and made 3D-pen art and soap in the kids zone. STEMEOC also ran its first hybrid Super Brain math contest: 4,400 students sat two online rounds, and the top 1,000 took the final exam at the festival.",
          "Gender equality ran through the event: every exhibition team needed at least one girl, every Robot Sumo team at least one female member, and 63% of the 197 volunteers were women.",
        ],
        highlights: [
          "Theme: Cambodia 4.0",
          "207 STEM projects from 24 schools",
          "Robot Sumo Challenge: 54 teams, 108 students, half of them girls",
          "Super Brain math contest: 4,400 students",
          "11 STEM Talk speakers, half of them women",
          "58 sponsors and partners",
          "122,000+ people reached online",
        ],
        // Report STEM17.pdf (STEM TEAM drive)
        stats: [
          { value: "13,000", label: "Visitors" },
          { value: "207", label: "STEM projects" },
          { value: "24", label: "Schools" },
          { value: "197", label: "Volunteers" },
        ],
        participationUnit: "people",
        participation: [
          { category: "Super Brain math contest", count: 4400 },
          { category: "Public school students by bus", count: 2500 },
          { category: "XR/VR corner", count: 1000 },
          { category: "Kids workshops", count: 400 },
          { category: "Volunteers", count: 197 },
          { category: "Robot Sumo competitors", count: 108 },
        ],
        // Winners 17th ACSF & WRO 2023.docx (STEM TEAM drive)
        winners: {
          groups: [
            {
              category: "Robot Sumo: Non-Lego",
              division: "Senior",
              teams: [
                { name: "Imposter", place: "1st place", school: "E2STEM Education" },
                { name: "Travel to Technology", place: "2nd place", school: "Westline School STM" },
                { name: "Split Bot", place: "3rd place", school: "EYC – Aziza" },
              ],
            },
            {
              category: "Robot Sumo: Non-Lego",
              division: "Junior",
              teams: [
                { name: "The Unknown", place: "1st place", school: "Dewey International School – BMC Campus" },
                { name: "Cassia Virtual", place: "2nd place", school: "Westline School" },
                { name: "SZ Heroes", place: "3rd place", school: "Westline School Chbar Ampov" },
              ],
            },
            {
              category: "Robot Sumo: Lego",
              teams: [
                { name: "Eminem", place: "1st place", school: "Canadian International School" },
                { name: "Wo Mei You Qian", place: "2nd place", school: "Canadian International School" },
                { name: "Zombeat", place: "3rd place", school: "Neeson Cripps Academy" },
              ],
            },
          ],
        },
      },
      {
        slug: "2021",
        year: "2021",
        video: "Y2XhehCPjT0",
        date: "25–29 January 2021",
        title: "Annual Cambodia STEM Festival 2021",
        venue: "Online",
        summary:
          "The 16th festival and Cambodia's first virtual STEM Festival, held online during the COVID-19 pandemic so students could keep sharing their projects.",
        body: [
          "With the COVID-19 pandemic ruling out a live event, the 16th festival moved online for the first time, running over five days so students could keep sharing their projects. It closed with an online award ceremony.",
        ],
        image: "/uploads/events/festival-2021/01.jpg",
        photos: [{ src: "/uploads/events/festival-2021/awards.jpg", alt: "Announcement of the 16th festival's online award ceremony", contain: true }],
      },
      {
        slug: "2019",
        year: "2019",
        date: "2019",
        title: "Annual Cambodia STEM Festival 2019",
        summary: "The 15th festival: more than 13,000 visitors and over 200 STEM projects.",
        body: [
          "The 15th festival welcomed more than 13,000 visitors and featured over 200 STEM projects from students across Cambodia.",
        ],
        stats: [
          { value: "13,000+", label: "Visitors" },
          { value: "200+", label: "STEM projects" },
        ],
      },
    ],
  },

  icia: {
    heroTitle: "International Creativity and Innovation Award",
    summary:
      "ICIA is a global competition and learning platform where creativity meets innovation. STEMEOC runs the Cambodia National Selection and hosted the 2026 Global Round in Phnom Penh.",
    heroPhoto: "/uploads/681978669_1378614724312189_7724845010848517612_n.jpg",
    whatIsTitle: "What is ICIA?",
    whatIs:
      "The International Creativity and Innovation Award (ICIA), initiated by Krya Global and Crebiz Factory, is more than a competition: it is a learning platform where students turn bold ideas into real solutions. STEMEOC brings ICIA to Cambodia in collaboration with the Ministry of Education, Youth and Sports, the Ministry of Tourism and the Ministry of Environment. Students compete in three categories: Inventor Wannabe, Innovation Challenge and Innovation Award.",
    overviewImage: "/uploads/events/icia-2026/group.jpg",
    overviewWide: true,
    stats: [
      { value: "27", label: "Countries" },
      { value: "33", label: "National selections" },
      { value: "3", label: "Student categories" },
    ],
    sections: [],
    photos: [
      { src: "/uploads/ICIA-Box.jpg", alt: "ICIA award ceremony" },
      { src: "/uploads/681978669_1378614724312189_7724845010848517612_n.jpg", alt: "Opening day of the ICIA Global Round 2026" },
      { src: "/uploads/682511379_1380390724134589_5403311687650702745_n.jpg", alt: "Participants on day 2 of the ICIA Global Round 2026" },
      { src: "/uploads/682141820_1380405444133117_32712812770791493_n.jpg", alt: "Cultural Night Party at the ICIA Global Round 2026" },
      { src: "/uploads/625262244_1310935147746814_8225481027416273051_n.jpg", alt: "ICIA 2026 Cambodia National Selection poster", contain: true },
      { src: "/uploads/events/icia-2026/01.jpg", alt: "Participants on stage at the ICIA 2026 Global Round in Cambodia" },
      { src: "/uploads/events/icia-2026/02.jpg", alt: "Students with kramas at the ICIA 2026 Global Round" },
      { src: "/uploads/events/icia-2026/03.jpg", alt: "Team Cambodia at ICIA 2026" },
      { src: "/uploads/events/icia-2026/awards.jpg", alt: "Award ceremony at the ICIA 2026 Global Round" },
    ],
    events: [
      {
        slug: "global-round-2026",
        year: "2026",
        date: "24–26 April 2026",
        title: "ICIA Global Round 2026",
        venue: "Phnom Penh, Cambodia",
        summary:
          "Cambodia hosted innovators, educators and leaders from 33 national selections in 27 countries for three days of competitions, forums and exhibitions.",
        body: [
          "For the first time, Cambodia hosted the Global Round of the International Creativity and Innovation Award. STEMEOC brought the event to Phnom Penh with Krya Global and Crebiz Factory, in collaboration with the Ministry of Education, Youth and Sports, the Ministry of Tourism and the Ministry of Environment.",
          "In March, STEMEOC and its international partners briefed H.E. Kim Sethany on preparations. Day 1 opened with a campus tour and a welcome dinner for participants from around the world, and day 2 ended with a Cultural Night Party sharing Cambodia's culture and hospitality.",
          "Students competed in three categories: Inventor Wannabe, Innovation Challenge (with the Ministry of Environment and SEAMEO) and Innovation Award. Alongside the competition ran the Startup Innovation Weekend, the Educators Meetalk forum on AI in education, and the first Teach Me Award for educators.",
        ],
        highlights: [
          "Public exhibition on 25 April at Paragon International School",
          "Startup Innovation Weekend for student and professional startups",
          "Educators Meetalk: speakers from the US, Cambodia, Malaysia and Japan",
          "First Teach Me Award, recognizing educators",
          "Global Celebration and World Creativity and Innovation Day on 26 April",
        ],
        stats: [
          { value: "27", label: "Countries" },
          { value: "33", label: "National selections" },
          { value: "1,550", label: "Visitors" },
          { value: "3", label: "Days" },
        ],
        // ICIA 2026 Global Round Report (STEM TEAM drive), teams per category
        participationUnit: "teams",
        participation: [
          { category: "Innovation Award", count: 76 },
          { category: "Innovation Challenge", count: 40 },
          { category: "Startup", count: 20 },
        ],
        image: "/uploads/events/icia-2026/01.jpg",
        photos: [
          { src: "/uploads/events/icia-2026/02.jpg", alt: "Team Cambodia at the ICIA Global Round 2026" },
          { src: "/uploads/events/icia-2026/03.jpg", alt: "International participants at the ICIA Global Round 2026" },
          { src: "/uploads/681978669_1378614724312189_7724845010848517612_n.jpg", alt: "Opening day of the ICIA Global Round 2026" },
          { src: "/uploads/682511379_1380390724134589_5403311687650702745_n.jpg", alt: "Participants on day 2 of the ICIA Global Round 2026" },
          { src: "/uploads/682141820_1380405444133117_32712812770791493_n.jpg", alt: "Cultural Night Party at the ICIA Global Round 2026" },
          {
            src: "/uploads/653712120_1348361477337514_1919288644011531013_n.jpg",
            alt: "STEMEOC and international partners brief H.E. Kim Sethany on ICIA 2026 preparations",
          },
        ],
        winners: {
          intro: "The Titanium and Grand awardees of the ICIA 2026 Global Round in Cambodia, as announced by ICIA.",
          photos: [{ src: "/uploads/events/icia-2026/awards.jpg", alt: "Awardees on stage with their national flags at the ICIA 2026 Global Round" }],
          groups: [
            {
              category: "Innovation Award",
              teams: [
                { name: "TRACE" },
                { name: "SeizAlert" },
                { name: "Gobind" },
                { name: "FIREGUARD: A LoRa-Integrated Hybrid Smart Fire Detection and Suppression System" },
                { name: "Flow to Power: Converting Kinetic Energy into Electricity" },
                { name: "FriendlyCom: A Solar-Powered Garbage Bin as a Collecting and Charging Station" },
                { name: "FV (Fish Viscera): Dietary Factor in Vermicast Production" },
                { name: "Green Gold: Evaluating Compost Impact on Soil Variants" },
                { name: "AC Water Recycling", country: "India" },
                { name: "EpiTrack", country: "Kazakhstan" },
                { name: "Animal Alert", country: "Kazakhstan" },
                { name: "A Prophylactic Approach to Iodine Deficiency", country: "Romania" },
              ],
            },
            {
              category: "Innovation Challenge",
              teams: [
                { name: "OVO-AI" },
                { name: "AI Eco Ally" },
                { name: "Electri-Dry" },
                { name: "PETraform" },
                { name: "A Hands-on Approach to Statistics Using Recyclables" },
                { name: "Maggotopia" },
              ],
            },
            {
              category: "Inventor Wannabe",
              teams: [
                { members: ["Chea Chansoneeya", "Ourng Mana", "Virak Noparoth"] },
                { members: ["Aliyah Joanna C.", "Achsah Ivanna C."] },
                { members: ["Putluru Dhanvin Sai Reddy"] },
                { members: ["Seng Lyza", "Cheth Chanlina", "Pheak Hanntheareach"] },
              ],
            },
            {
              category: "Startup Innovation Weekend",
              teams: [
                { name: "Bamnang Holdings Pte. Ltd." },
                { name: "Duluin" },
              ],
            },
          ],
          // Awards List - ICIA 2026.xlsx (STEM TEAM drive)
          awards: [
            { name: "Top 10: Designing Waste-Free Learning Spaces", presenter: "LCT. Oeurn Panchakneath, Undersecretary of State, Ministry of Environment" },
            { name: "Top 10: AI to solve real learning problems", presenter: "Dr. Songheang Ai, Director of SEAMEO TED" },
            { name: "Appreciation Award: Most Innovative School", presenter: "Mr. Antonius Malem Barus, CEO of Krya Global and ICIA Initiator" },
            { name: "Innovation Challenge: Titanium Award", presenter: "Dr. Umawathy Techanamurthy and Daryl Lim" },
            { name: "Innovation Award: Titanium Award", presenter: "Mr. Krishnajie, Chargé d'affaires of the Republic of Indonesia in Phnom Penh" },
            { name: "Grand Award: Innovation Challenge", presenter: "Ms. Eang Nithijounie Dene" },
            { name: "Grand Award: Innovation Award", presenter: "H.E. Dr. Kim Sethany" },
            { name: "StartUp Exchange: Grand Award", presenter: "H.E. Mr. Marcos dos Reis da Costa, Ambassador of Timor-Leste to Cambodia" },
            { name: "TeachME Award: Top 3", presenter: "H.E. Dr. Hang Chuon Naron" },
          ],
        },
      },
      {
        slug: "national-selection-2026",
        year: "2026",
        date: "14 March 2026",
        title: "ICIA Cambodia National Selection 2026",
        summary:
          "Young Cambodian innovators competed on a national stage for places in the ICIA 2026 Global Round.",
        body: [
          "Registration for the Cambodia National Selection opened in February 2026, calling on young innovators, creators and changemakers to bring their ideas to a national stage.",
          "The national selection took place on 14 March 2026. Teams that stood out went on to the Global Round in Phnom Penh on 24–26 April.",
        ],
        highlights: ["Registration fee: $10 per team", "Global Round: Phnom Penh, 24–26 April 2026"],
        // ICIA 2026 National Selection Report (STEM TEAM drive)
        stats: [
          { value: "176", label: "Teams" },
          { value: "455", label: "Attendees" },
          { value: "60", label: "Winners" },
          { value: "19", label: "Volunteers" },
        ],
        participationUnit: "teams",
        participation: [
          { category: "Innovation Award", count: 79 },
          { category: "Inventor Wannabe", count: 61 },
          { category: "Innovation Challenge", count: 36 },
        ],
        image: "/uploads/625262244_1310935147746814_8225481027416273051_n.jpg",
        imageContain: true,
        photos: [
          { src: "/uploads/625262244_1310935147746814_8225481027416273051_n.jpg", alt: "ICIA 2026 Cambodia National Selection poster", contain: true },
        ],
      },
    ],
  },

  "eco-stem": {
    heroTitle: "ECO-STEM",
    summary:
      "ECO-STEM is an initiative that integrates STEM education with environmental awareness. It encourages students to explore innovative and sustainable solutions to environmental challenges while taking an active role in promoting sustainability within their communities.",
    whatIsTitle: "What is ECO-STEM?",
    whatIs:
      "Environmental stewardship is a key commitment of STEMEOC. Through ECO-STEM (formerly known as Eco Heroes), we aim to raise environmental awareness and encourage students to apply their STEM knowledge to sustainability challenges.\n\nThe initiative encompasses community clean-up activities, plastic awareness campaigns and green innovation projects showcased at the annual Cambodia STEM Festival. As part of our commitment to sustainable practices, the 18th Annual Cambodia STEM Festival prevented the use of more than 10,000 single-use plastic items.",
    overviewImage: "/uploads/Artboard-5.png",
    stats: [
      { value: "5", label: "Provinces Covered" },
      { value: "200", label: "Total Cleanups" },
      { value: "30", label: "Schools" },
      { value: "5", label: "Projects" },
    ],
    sections: [],
    photos: [
      { src: "/uploads/events/cleanup-2024/01.jpg", alt: "Students carrying collection bags during Eco-STEM Clean-up Day 2024" },
      { src: "/uploads/events/cleanup-2024/02.jpg", alt: "Volunteers collecting waste on Eco-STEM Clean-up Day 2024" },
      { src: "/uploads/events/plastic-odyssey-2019/01.jpg", alt: "Eco-STEM  on the deck of the Plastic Odyssey ship" },
      { src: "/uploads/events/plastic-odyssey-2019/02.jpg", alt: "Students and guides with worksheets aboard Plastic Odyssey" },
      { src: "/uploads/events/plastic-odyssey-2019/03.jpg", alt: "Students exploring the Plastic Odyssey ship's lab and library" },
      { src: "/uploads/events/festival-2024/01.jpg", alt: "Green Innovation exhibition projects at Cambodia STEM Festival" },
      { src: "/uploads/6057366070777463922.jpg", alt: "Educational trip to Keo Seima Wildlife Sanctuary" },
      { src: "/uploads/events/festival-2025/01.jpg", alt: "Eco-STEM student participants showcase" },
    ],
    events: [
      {
        slug: "khnong-phsar-hike-2026",
        year: "2026",
        date: "December 2026",
        title: "Khnong Phsar Hike 2026",
        venue: "Khnong Phsar, Kampong Speu",
        summary:
          "An ECO-STEM study hike up Khnong Phsar mountain in Kampong Speu, where students explored the grasslands, rock formations and forest views.",
        body: [
          "In December 2026, ECO-STEM students joined a study hike up Khnong Phsar mountain in Kampong Speu Province.",
          "The hike took students across open grasslands and rocky ridges with wide views of the surrounding forest, giving them a first-hand look at the landscapes that environmental protection aims to keep.",
        ],
        hero: "/uploads/events/khnong-phsar-2026/hero.webp",
        image: "/uploads/events/khnong-phsar-2026/01.webp",
        photos: [
          { src: "/uploads/events/khnong-phsar-2026/01.webp", alt: "ECO-STEM group photo with the banner below Khnong Phsar mountain" },
          { src: "/uploads/events/khnong-phsar-2026/02.webp", alt: "Students resting on the rocks above the forest at Khnong Phsar" },
          { src: "/uploads/events/khnong-phsar-2026/03.webp", alt: "ECO-STEM students waving from the bus on the way to Khnong Phsar" },
          { src: "/uploads/events/khnong-phsar-2026/04.webp", alt: "Hikers on the dirt road with the Khnong Phsar mountains behind them" },
          { src: "/uploads/events/khnong-phsar-2026/05.webp", alt: "Students posing at the trailhead shelter before the climb" },
          { src: "/uploads/events/khnong-phsar-2026/06.webp", alt: "A line of hikers walking through tall grass beside the forest" },
          { src: "/uploads/events/khnong-phsar-2026/07.webp", alt: "Students taking a break on the trail with a local dog" },
          { src: "/uploads/events/khnong-phsar-2026/08.webp", alt: "Two students watching the sunset over the mountains from Khnong Phsar" },
        ],
      },
      {
        slug: "wcs-keo-seima-2025",
        year: "2025",
        date: "12–14 August 2025",
        title: "Educational Trip to Keo Seima Wildlife Sanctuary",
        venue: "Keo Seima Wildlife Sanctuary, Mondulkiri",
        summary:
          "A three-day field trip to Keo Seima Wildlife Sanctuary for students from 31 schools and universities, supported by the Keo Seima REDD+ Project.",
        body: [
          "STEMEOC organised a three-day, two-night educational field trip to the Keo Seima Wildlife Sanctuary in Mondulkiri Province, from 12 to 14 August 2025. The programme brought together students from 31 public and private high schools and universities in Phnom Penh. This initiative was supported by the Keo Seima REDD+ Project.",
          "On behalf of STEMEOC, we are truly excited, grateful and deeply honoured that the Deputy Director of the Department of Environment and the Head of the Keo Seima Wildlife Sanctuary Office granted us the opportunity to lead this trip for our participating students.",
          "We hope that this field trip has given the students new experiences and valuable knowledge about forest conservation, wildlife and biodiversity in the Keo Seima area, and that it will inspire them to share these insights with others and contribute to the protection of forests and biodiversity in Cambodia.",
        ],
        stats: [{ value: "31", label: "Schools and universities" }],
        sponsors: [
          {
            tier: "Supported by",
            items: [
              { name: "Keo Seima REDD+ Project", logo: "/uploads/partners/sponsors/ksws-redd.webp" },
              { name: "Wildlife Conservation Society (WCS)", logo: "/uploads/partners/sponsors/wcs.webp" },
            ],
          },
        ],
        hero: "/uploads/events/keo-seima-2025/hero.webp",
        image: "/uploads/events/keo-seima-2025/01.webp",
        // From the STEM Cambodia Facebook post, 18 August 2025.
        photos: [
          { src: "/uploads/events/keo-seima-2025/01.webp", alt: "Students and staff with the trip banner beside the bus in Mondulkiri" },
          { src: "/uploads/events/keo-seima-2025/02.webp", alt: "Group photo on the grassland hills of Keo Seima" },
          { src: "/uploads/events/keo-seima-2025/03.webp", alt: "Guests and students at the welcome session in Keo Seima" },
          { src: "/uploads/events/keo-seima-2025/04.webp", alt: "Students walking along a forest trail" },
          { src: "/uploads/events/keo-seima-2025/05.webp", alt: "Students on a viewing deck at sunset" },
          { src: "/uploads/events/keo-seima-2025/06.webp", alt: "Students and rangers gathered in the forest" },
          { src: "/uploads/events/keo-seima-2025/07.webp", alt: "Students posing behind the Keo Seima Wildlife Sanctuary welcome board" },
          { src: "/uploads/events/keo-seima-2025/08.webp", alt: "Group photo with guides under the forest trees" },
        ],
      },
      {
        slug: "cleanup-day-2024",
        year: "2024",
        date: "8 June 2024",
        title: "Eco-STEM Clean-up Day 2024",
        venue: "Mean Commune, Ou Reang Ov District",
        summary:
          "As part of the national \"Clean Cambodia, Khmer Can Do It\" campaign, STEMEOC brought together students, volunteers, local authorities and the Ministry of Environment to clean public spaces.",
        body: [
          "As part of the national \"Clean Cambodia, Khmer Can Do It\" campaign, STEMEOC brought together students, volunteers, local authorities and the Ministry of Environment to clean public spaces and promote environmental responsibility within local communities.",
          "Beyond the clean-up activities, the initiative aimed to raise awareness of plastic pollution and the importance of responsible waste management. By actively involving students in community-based environmental activities, we hope to encourage more sustainable everyday practices and foster a greater sense of responsibility towards the environment.",
        ],
        image: "/uploads/events/cleanup-2024/01.jpg",
        photos: [
          { src: "/uploads/events/cleanup-2024/01.jpg", alt: "Students carrying collection bags during Eco-STEM Clean-up Day 2024" },
          { src: "/uploads/events/cleanup-2024/02.jpg", alt: "Volunteers collecting waste along the road on Eco-STEM Clean-up Day 2024" },
          { src: "/uploads/events/cleanup-2024/03.jpg", alt: "Opening speech with local authorities at Eco-STEM Clean-up Day 2024" },
          { src: "/uploads/events/cleanup-2024/04.jpg", alt: "Two volunteers picking up plastic waste in the greenery" },
        ],
      },
      {
        slug: "green-festival-2024",
        year: "2024",
        date: "10–11 May 2024",
        title: "Green Innovation at the STEM Festival 2024",
        venue: "AEON Mall Mean Chey",
        summary:
          "Students presented projects on renewable energy, waste management, biodiversity and sustainable agriculture, and the festival avoided more than 10,000 plastic items.",
        body: [
          "Sustainability was the theme of the 18th Annual Cambodia STEM Festival. Students presented projects on renewable energy, waste management, biodiversity conservation and sustainable agriculture.",
          "The festival itself committed to eco-friendly practices and avoided more than 10,000 single-use plastic items, including bottles, cups and straws.",
        ],
        stats: [{ value: "10,000+", label: "Plastic items avoided" }],
        image: "/uploads/events/festival-2024/01.jpg",
      },
      {
        slug: "plastic-odyssey-2019",
        hero: "/uploads/events/plastic-odyssey-2019/hero.webp",
        year: "2024",
        date: "September 2024",
        title: "Plastic Odyssey Educational Visit 2024",
        summary: "Eco-STEM students boarded the Plastic Odyssey during its stopover in Phnom Penh to learn about plastic pollution and recycling.",
        body: [
          "In September 2024, students participating in STEMEOC’s Eco-STEM  had the opportunity to board the Plastic Odyssey during its stopover in Phnom Penh.",
          "Plastic Odyssey is an international expedition launched in 2022 to combat plastic pollution and promote sustainable waste management solutions. Serving as a floating laboratory and recycling workshop, the vessel travels around the world to explore innovative recycling technologies and share practical solutions to reducing plastic waste.",
          "The educational visit provided students with an opportunity to deepen their understanding of plastic pollution and its environmental impact, while learning about recycling technologies and alternatives to single-use plastics.",
          "Through this experience, STEMEOC aimed to demonstrate the role of science and technology in addressing environmental challenges and encourage students to adopt more sustainable practices in their daily lives.",
        ],
        // From the "Eco Heroes Embark on an Eye-Opening Plastic Odyssey Exploration Tour" post on the old site.
        photos: [
          { src: "/uploads/events/plastic-odyssey-2019/01.jpg", alt: "Eco-STEM  on the deck of the Plastic Odyssey ship" },
          { src: "/uploads/events/plastic-odyssey-2019/02.jpg", alt: "Eco-STEM  and guides with their worksheets aboard the Plastic Odyssey" },
          { src: "/uploads/events/plastic-odyssey-2019/03.jpg", alt: "Students exploring the Plastic Odyssey ship's lab and library" },
          { src: "/uploads/events/plastic-odyssey-2019/04.jpg", alt: "Eco-STEM  listening to a talk aboard the Plastic Odyssey" },
          { src: "/uploads/events/plastic-odyssey-2019/05.jpg", alt: "A Plastic Odyssey crew member showing students the ship's bridge" },
        ],
      },
    ],
  },

  "stem-sisters": {
    heroTitle: "STEM Sisters Cambodia",
    heroPhoto: "/uploads/events/stem-sisters/01.jpg",
    summary:
      "A mentoring program that empowers young Cambodian women to pursue careers in science, technology, engineering and mathematics.",
    whatIsTitle: "What is STEM Sisters?",
    whatIs:
      "STEM Sisters is a three-tier mentoring program that builds a supportive STEM community for girls and women. Pro-Sisters (young professional women in STEM) mentor Big Sisters (women studying STEM at university), who mentor Little Sisters (high-school girls). Little Sisters attend a Leadership Academy, then return to their schools to start their own STEM Clubs for boys and girls together, led by the girls.",
    overviewImage: "/uploads/SS-Box-scaled.jpg",
    stats: [
      { value: "60", label: "Core participants (cycles 1–2)" },
      { value: "3", label: "Mentoring tiers" },
      { value: "3", label: "Cycles run" },
    ],
    sections: [],
    photos: [1, 2, 3, 4, 5, 6].map((n) => ({
      src: `/uploads/events/stem-sisters/0${n}.jpg`,
      alt: "STEM Sisters workshop with girls building and coding robots",
    })),
    events: [
      {
        slug: "cycle-3-2021",
        year: "2021",
        date: "2021",
        title: "STEM Sisters 2021: Online Robotics",
        summary:
          "During the COVID-19 pandemic, STEM Sisters created a pandemic-proof online robotics program that reached students across the country.",
        body: [
          "With schools closed by the COVID-19 pandemic, STEM Sisters rebuilt the program for a third cycle as an online robotics course that reached students across the country.",
        ],
      },
      {
        slug: "cycles-1-2",
        year: "2019–20",
        date: "2019–2020",
        title: "STEM Sisters 2019–2020: Cycles 1 & 2",
        summary:
          "A core group of 60 Pro-Sisters, Big Sisters and Little Sisters. Little Sisters trained at the Leadership Academy and started STEM Clubs in their own schools.",
        body: [
          "The first two cycles brought together a core group of 60 girls and women across three levels: Pro-Sisters (young professional women in STEM), Big Sisters (women studying STEM majors) and Little Sisters (high-school girls).",
          "Little Sisters attended a Leadership Academy for training in leadership, coaching and mentoring. They then returned to their schools, gathered their classmates and started STEM Clubs for boys and girls, led by the girls.",
        ],
        stats: [
          { value: "60", label: "Core participants" },
          { value: "3", label: "Mentoring tiers" },
        ],
        image: "/uploads/SS-Box-scaled.jpg",
      },
    ],
  },
};

/** One edition of a program, or undefined. */
export function getProgramEvent(programSlug: string, eventSlug: string) {
  return PROGRAM_PAGES[programSlug]?.events?.find((e) => e.slug === eventSlug);
}

// every event sponsor, deduped, vendors skipped
export function allSponsors(first: { name: string; logoUrl: string }[] = []) {
  const out = [...first];
  for (const page of Object.values(PROGRAM_PAGES))
    for (const event of page.events ?? [])
      for (const tier of event.sponsors ?? []) {
        if (/vendor/i.test(tier.tier)) continue;
        for (const { name, logo } of tier.items) {
          if (!logo || out.some((p) => p.logoUrl === logo || name.startsWith(p.name) || p.name.startsWith(name))) continue;
          out.push({ name, logoUrl: logo });
        }
      }
  return out;
}
