// Edit the words inside quotes. Keep the commas between entries.
const content = {
  intro: "(insert text here)",
  reflection: "(insert text here)",
  about: "(insert text here)",
  image: "assets/night.svg",
  imageDescription: "A crescent moon above mountains at night",

  riskHeading: "When screen time gets in the way",
  transition: "But that’s not all.",
  benefitHeading: "What screen time can make possible",
  more: "Learn more",
  less: "Show less",

  risks: [
    {
      image: "assets/sleep.svg",
      title: "Sleep",
      statement: "Late-night scrolling can push bedtime later.",
      details: "You open one video in bed. By the time you look at the clock, half an hour has gone by. Light plays a part, too. Long exposure to screen light in the evening can suppress melatonin, a hormone that signals nighttime. A review of 25 studies found that young people tended to fall asleep slightly later on days they used screens more than usual. Researchers found no clear change in total sleep time.",
      sources: ["ricketts", "bourke"]
    },
    {
      image: "assets/movement.svg",
      title: "Movement",
      statement: "Long screen sessions can leave less time to move.",
      details: "In a U.S. survey of 12- to 17-year-olds, 70.4% of those with two hours or less of weekday screen time said they were active for at least an hour on most or all days. Among those with four hours or more, that figure was 54.4%. The survey excluded schoolwork. It can’t tell us whether screen use caused the difference. Following a dance tutorial counts as screen time and movement at once.",
      sources: ["black"]
    },
    {
      image: "assets/focus.svg",
      title: "Focus",
      statement: "A single notification can interrupt a study session.",
      details: "You’re halfway through a math problem when the group chat lights up. After you reply, you have to find your place again. In the 2022 PISA survey, about 30% of students across OECD countries said their own device use distracted them in most or every math lesson. Students who silenced notifications during class reported fewer distractions.",
      sources: ["oecd"]
    }
  ],
  benefits: [
    {
      image: "assets/connection.svg",
      title: "Connection",
      statement: "A quick check-in can help friends feel closer.",
      details: "A voice note after a tough game or a photo from a friend who moved away can keep you in each other’s lives. In a Pew Research Center survey of U.S. teens ages 13–17, 74% said social media helped them feel more connected to what their friends were doing. And 52% said it made them feel they had people to lean on during tough times.",
      sources: ["pew"]
    },
    {
      image: "assets/creativity.svg",
      title: "Creativity",
      statement: "Digital tools give you a place to make and share your work.",
      details: "The same phone you use to watch a music video can record a beat, shoot a scene or edit a first cut. You can try different versions and ask a friend which one works best. In Pew Research Center’s survey, 63% of U.S. teens said social media gave them a place to express their creativity.",
      sources: ["pew"]
    },
    {
      image: "assets/learning.svg",
      title: "Learning",
      statement: "Online lessons let you practice at your own pace.",
      details: "If a teacher’s explanation went by too fast, you can replay a tricky step, pause the video and try the next problem yourself. A review of 48 studies found a small positive link between using devices for education and teens’ academic performance. Results varied by how students used their devices. Extra hours on a screen alone don’t guarantee better grades.",
      sources: ["wang"]
    }
  ],

  // The keys below match the source names on each card.
  references: {
    black: {
      label: "Black et al.",
      entry: "Black, Lindsey I., et al. “QuickStats: Percentage of Children and Adolescents Aged 12–17 Years Who Participated in 60 Minutes of Physical Activity Most Days or Every Day, by Daily Hours of Screen Time Use—United States, July 2021–December 2023.”",
      publication: "Morbidity and Mortality Weekly Report",
      date: "vol. 73, no. 44, 7 Nov. 2024, p. 1013",
      url: "https://doi.org/10.15585/mmwr.mm7344a5"
    },
    bourke: {
      label: "Bourke et al.",
      entry: "Bourke, Matthew, et al. “Within-Person Association Between Daily Screen Use and Sleep in Youth: A Systematic Review and Meta-Analysis.”",
      publication: "JAMA Pediatrics",
      date: "vol. 180, no. 5, 2026, pp. 500–09",
      url: "https://doi.org/10.1001/jamapediatrics.2025.6490"
    },
    pew: {
      label: "Faverio et al.",
      entry: "Faverio, Michelle, et al. “Teens, Social Media and Mental Health.”",
      publication: "Pew Research Center",
      date: "22 Apr. 2025",
      url: "https://www.pewresearch.org/internet/2025/04/22/teens-social-media-and-mental-health/"
    },
    oecd: {
      label: "OECD",
      entry: "Organisation for Economic Co-operation and Development.",
      publication: "PISA 2022 Results (Volume II): Learning During – and From – Disruption",
      date: "OECD Publishing, 2023, ch. 5",
      url: "https://www.oecd.org/en/publications/pisa-2022-results-volume-ii_a97db61c-en/full-report/component-14.html"
    },
    ricketts: {
      label: "Ricketts et al.",
      entry: "Ricketts, Emily J., et al. “Electric Lighting, Adolescent Sleep and Circadian Outcomes, and Recommendations for Improving Light Health.”",
      publication: "Sleep Medicine Reviews",
      date: "vol. 64, Aug. 2022, article 101667",
      url: "https://doi.org/10.1016/j.smrv.2022.101667"
    },
    wang: {
      label: "Wang et al.",
      entry: "Wang, Fang, et al. “Educational Digital Inequality: A Meta-Analysis of the Relationship between Digital Device Use and Academic Performance in Adolescents.”",
      publication: "Computers & Education",
      date: "vol. 213, 2024, article 105003",
      url: "https://doi.org/10.1016/j.compedu.2024.105003"
    }
  }
};
