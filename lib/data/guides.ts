export const guides = [
  {
    slug: "skills-for-an-ai-powered-world", category: "Artificial Intelligence",
    searchDescription: "Practice four habits for checking an AI-generated answer. Define the decision, trace the evidence and explain the result before someone acts on it.",
    title: "The skills that matter in an AI-powered world",
    description: "Four habits for checking an AI answer before someone acts on it.",
    image: "light-network", alt: "Fiber-optic strands carrying points of light against a dark background",
    introduction: "Imagine a colleague asks an assistant why customer returns rose. It gives a confident explanation and draws a tidy chart. Before that answer goes into a meeting, someone still needs to check what the question meant and whether the evidence holds.",
    sections: [
      ["Define the decision", "Ask what the reader will do with the answer. A warehouse manager deciding which product to inspect needs a different comparison from a finance lead forecasting costs. Write down the decision and the group of orders it concerns."],
      ["Trace the evidence", "Pick one number from the generated chart and reproduce it from the order records. Check the date range, currency, and how cancellations were handled. Save that calculation so a teammate can repeat it."],
      ["Test the awkward case", "Try a product with one sale, a refund processed the following month, or a missing product code. These small tests show where the explanation breaks. Keep the failed examples alongside the working ones."],
      ["Explain what you know", "Hand your colleague a short note with the finding, a link to the calculation, and one remaining uncertainty. That gives the next person enough context to challenge the answer or act on it."],
    ],
  },
  {
    slug: "roadmap-to-a-career-in-data", category: "Career Development",
    searchDescription: "Turn a business question into an analytics portfolio project. Show how you investigated the data, checked your findings and communicated a decision.",
    title: "Your roadmap to a career in data",
    description: "Turn one business question into a project you can walk through in an interview.",
    image: "data-career", alt: "A professional reviewing work on a laptop beside an office window",
    introduction: "A small, finished investigation gives you something specific to discuss with a hiring team. Start with a familiar question such as which products are returned most often, then take it from a spreadsheet to a recommendation.",
    sections: [
      ["Get to know the records", "Choose a public or licensed dataset that you can share. Describe what one row represents. Check for duplicate orders, missing dates, and refund amounts recorded with different signs. Record the choices you make while cleaning it."],
      ["Build a comparison", "Use SQL to group orders by product and count returns. Calculate a return rate alongside the raw count. A popular product may lead on count while a quieter product has the higher rate. Show both so the reader can see the difference."],
      ["Make one chart earn its place", "Choose the chart that best supports the decision. Label units, explain the time period, and flag products with very few orders. Ask someone unfamiliar with the data what they would investigate first."],
      ["Package it for an interview", "Publish the query, a reproducible data sample, the chart, and a short account of what you found. Practice explaining one mistake you caught and the extra evidence you would collect before recommending a change."],
    ],
  },
  {
    slug: "beyond-prompting-ai-engineering", category: "Technology & Innovation",
    searchDescription: "Follow a document assistant from prototype to service. Explore retrieval, access permissions, evaluation and deployment decisions that make an AI application useful.",
    title: "Beyond prompting: What it means to be an AI engineer",
    description: "Follow a document assistant from its first answer to a service a team can depend on.",
    image: "processor", alt: "A close view of the gold contacts on a computer processor",
    introduction: "A prototype can answer a question in a notebook. A useful service also needs to know who is asking, which documents they can read, what to do when evidence is missing, and how to tell whether a change made its answers worse.",
    sections: [
      ["Start with retrieval", "For an internal handbook assistant, store the source document and version with each passage. Apply the reader’s access permissions before retrieving passages. Give the model only the material it needs to answer the question."],
      ["Write the checks first", "Collect questions with known answers, questions the handbook cannot answer, and questions about restricted material. Check whether the service finds the right passage, cites it accurately, and asks for clarification when appropriate."],
      ["Measure the whole request", "Track time spent retrieving documents separately from time spent generating the answer. Inspect failures and record the model and index versions used. Keep sensitive document text out of routine logs."],
      ["Make changes reversible", "Run the checks before changing a prompt, model, or index. Compare results on the same questions, release the change gradually, and keep a working version available. Those habits turn an impressive demo into maintainable software."],
    ],
  },
];
