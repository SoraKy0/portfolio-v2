// All the words on the site live here, so every version shows the same content.
window.SITE = {
  name: "Kshananth Jeyamohan",
  role: "Final-year Computer Science student at Newcastle University",
  github: "https://github.com/SoraKy0",
  linkedin: "", // TODO: add the LinkedIn URL
  about: [
    "Hi! I'm a final-year Computer Science student at Newcastle University. I'm from London and plan to work there after I graduate.",
    "I know I want to work in software engineering, but I haven't settled on a specialism within it yet, so I'm using my final year to try different areas.",
    "Right now, I'm focusing on the fundamentals, practising LeetCode and building projects to bridge the gap between university theory and industry. I'm also applying for graduate software engineering roles.",
  ],
  aboutShelf:
    "The shelves on your right hold my projects, from uni coursework to things I'm still building. Click one to have a look! (◕‿◕)",
  // Said by the slime when you ring the bell
  chatter: [
    "Welcome! Take anything you like off the shelf.",
    "Kshananth builds computers for fun.",
    "Favourite games? Souls-likes.",
    "Favourite character: Tony Tony Chopper.",
    "We don't stock sauces or vinegar. Shop rule.",
  ],
  skills: {
    Languages: ["Python", "TypeScript", "JavaScript", "HTML", "CSS"],
    Tools: ["React", "Express", "FastAPI", "PostgreSQL", "Docker", "Terraform", "Keras", "scikit-learn", "Git"],
  },
  projects: [
    {
      id: "atlas", name: "Atlas", color: "#2f7fd1", gel: "#74c8f2",
      kind: "University project, in progress",
      line: "A live world map of real planes",
      text: [
        "Atlas shows real planes moving around a world map, using live data from the OpenSky Network.",
        "The app runs in Docker, and every push is checked automatically with linting and tests. Next up is hosting it on Azure with Terraform.",
      ],
      facts: ["Plane positions update every 2 minutes"],
      stack: ["React", "TypeScript", "React Leaflet", "Express", "PostgreSQL", "Docker", "GitHub Actions", "Terraform"],
    },
    {
      id: "kaizen", name: "Kaizen Today", color: "#e0432f", gel: "#ff917f",
      kind: "Personal project, currently building",
      line: "A calmer place to talk about your day",
      text: [
        "Kaizen Today is a chill, low-pressure social space where people can talk about their day-to-day lives, share how they're feeling, and work towards their longer-term goals through regular check-ins.",
        "I'm building it because I've always felt that a lot of social media can be pretty toxic and overwhelming. I wanted to make something that feels more relaxed, somewhere you can just talk about the little things going on in your day without everything having to be polished, impressive, or performative.",
      ],
      facts: ["The daruma gets its second eye when Kaizen Today launches"],
      stack: ["React", "TypeScript", "Tailwind CSS", "Express", "PostgreSQL (planned)"],
    },
    {
      id: "turf", name: "Turf", color: "#3f9b57", gel: "#8bd783",
      kind: "Team project, second year",
      line: "A running game where you claim territory",
      text: [
        "Runners claim territory in their local area just by running through it in the real world, so a normal run turns into a game against other people nearby.",
        "I built most of the backend, including starting and ending runs, live GPS tracking, and an anti-cheat system that checks how fast you're moving between GPS points. It rejects anything impossible, like someone driving instead of running, but allows for the odd bad GPS reading so honest runners don't get punished.",
      ],
      facts: ["Built by a team of seven", "I wrote 14 automated tests"],
      stack: ["Python", "FastAPI", "PostgreSQL", "Flutter"],
    },
    {
      id: "vision", name: "Image Recognition", color: "#f0a21c", gel: "#ffcb52",
      kind: "University project, final year",
      line: "A model that learns to tell ships from cats",
      text: [
        "I built an image recognition model from scratch and trained it on 5,000 tiny photos in 10 categories, from planes to frogs.",
        "Each improvement was tested against a simple first version. It's best at ships and worst at cats, and most of its mistakes mix up two animals or two vehicles.",
      ],
      facts: ["Validation accuracy went from 58.6% to 73.2%", "70.8% on the final test images"],
      stack: ["Python", "Keras", "EfficientNet", "PCA", "k-means"],
    },
    {
      id: "biomed", name: "Biomedical Data", color: "#7a5bb5", gel: "#bda8f0",
      kind: "University project, final year",
      line: "Finding patterns in proteins and patients",
      text: [
        "A set of data problems from biology and medicine: grouping related proteins into families, exploring how dementia progresses, and training models to classify proteins.",
        "Not every answer was a yes. Predicting which patients would get worse from their first visit only slightly beat guessing, and showing that clearly was part of the work.",
      ],
      facts: ["Compared 131,328 pairs of proteins", "0.82 macro F1 sorting proteins into superfamilies"],
      stack: ["Python", "pandas", "scikit-learn", "TensorFlow", "SHAP", "igraph"],
    },
    {
      id: "evolve", name: "Evolving Paintings", color: "#e2709a", gel: "#ffa3c4",
      kind: "University project, second year",
      line: "Repainting a picture with 100 shapes",
      text: [
        "An evolutionary algorithm that tries to recreate a painting using only 100 semi-transparent shapes. It starts with random attempts, keeps the ones that look closest to the real painting, and mutates them over thousands of generations.",
        "I improved it over seven versions and tested each one over five seeded runs.",
      ],
      facts: ["Accuracy went from 85% to 96%"],
      stack: ["Python", "Pillow"],
    },
  ],
};
