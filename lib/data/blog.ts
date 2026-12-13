import { guides } from "./guides";

export const topics = [
  { id: "ai-engineering", label: "AI engineering" },
  { id: "data-and-ml", label: "Data & machine learning" },
  { id: "careers", label: "Career development" },
  { id: "inside-redwood", label: "Learning and projects" },
] as const;

type Topic = typeof topics[number]["id"];
export type Article = {
  status?: "published" | "draft";
  author?: string; publishedAt?: string; updatedAt?: string;
  searchDescription?: string;
  slug: string; topic: Topic; category: string; title: string; description: string;
  cover: string; alt: string; introduction: string; sections: string[][];
};

const perspective: Article[] = guides.map(guide => ({
  ...guide,
  topic: guide.category === "Technology & Innovation" ? "ai-engineering" : "careers",
  cover: "/assets/perspective/" + guide.image + ".webp",
}));

const catalog: Article[] = [
  {
    slug: "test-what-your-assistant-retrieves", topic: "ai-engineering", category: "Retrieval",
    searchDescription: "Test a document assistant’s search results with ten handbook questions. Build an answer key, inspect the retrieved passages and compare changes against the same evidence.",
    title: "Did your assistant find the right page?",
    description: "A small retrieval test for a handbook assistant.",
    cover: "/assets/blog/retrieval.webp", alt: "A violet index card lifted from a file of translucent cards",
    introduction: "Two handbook pages mention travel. One explains how to book a train. The other says when a taxi is reimbursable. An assistant can find a page about the right subject and still miss the passage that answers the question.",
    sections: [
      ["Build an answer key", "Pick ten questions that colleagues might ask. For each one, write down the passage that contains the answer, its document version, and a second passage that looks plausible but answers a different question."],
      ["Inspect the shortlist", "Run the questions through retrieval alone. Read the first three results for each question. Count how often the answer-bearing passage appears, then look at the misses together. One large chunk might bury a short exception. A repeated heading might make two passages look interchangeable."],
      ["Change one thing", "Try including the section heading in each passage. Repeat the same ten questions and record which results moved. Keep the original settings and answer key so you can explain both the gains and any regressions."],
    ],
  },
  ...perspective,
  {
    slug: "teach-an-assistant-when-to-ask", topic: "ai-engineering", category: "Evaluation",
    searchDescription: "Evaluate how an AI assistant handles missing information. Compare paired questions, specify a useful follow-up and score the answer after the user clarifies.",
    title: "When should an AI assistant ask a follow-up?",
    description: "Test what happens when a question is missing one decisive detail.",
    cover: "/assets/blog/evaluation.webp", alt: "A red inspection lens over a grid of small tiles",
    introduction: "“Can I expense this trip?” sounds like a yes-or-no question. The answer might depend on the destination, the travel date, or which team approved it. A helpful assistant needs a way to recognize that gap.",
    sections: [
      ["Write a pair of questions", "Start with a question that the handbook answers completely. Make a second version by removing the one detail that changes the outcome. Keep everything else the same so that a different response has a clear explanation."],
      ["Describe a good follow-up", "List the missing fact and one short question that would establish it. Asking where the person traveled is more useful than asking them to explain the entire trip again. Check that the assistant does not request information the user has already supplied."],
      ["Score the next turn", "Answer the clarification as a user would and run the conversation again. Check that the new answer uses the supplied detail and cites the relevant passage. A well-phrased follow-up only helps if the next turn actually resolves the uncertainty."],
    ],
  },
  {
    slug: "time-a-request-end-to-end", topic: "ai-engineering", category: "Systems",
    searchDescription: "Trace a slow AI response from retrieval to the final token. Measure each stage, compare similar requests and check whether faster answers still use the right evidence.",
    title: "Where did those three seconds go?",
    description: "Follow a slow response through an AI application.",
    cover: "/assets/experience/workstation-still.jpg", alt: "Code on a laptop in a dim workspace",
    introduction: "A user waits for the whole answer. Your application may spend that time in several places before the first word reaches the screen. A single total tells you how the wait felt but gives you few clues about where to start.",
    sections: [
      ["Mark the boundaries", "Measure the time to receive the request, retrieve passages, get the model’s first token, and finish the response. Give each request one identifier so the stages can be read together without logging private question text."],
      ["Compare like with like", "Repeat a short question against the same index and settings. Compare a typical request with a slow one. If both retrieve documents quickly but the slow one spends longer waiting for its first token, investigate that boundary first."],
      ["Check the effect on the reader", "After a change, compare both the time until the first visible text and the time until the answer completes. Check the answers on the same example questions as well. Saving half a second is a poor trade if the evidence disappears from the response."],
    ],
  },
  {
    slug: "test-a-forecast-on-the-future", topic: "data-and-ml", category: "Machine learning",
    searchDescription: "Test a demand forecast on a week it hasn’t seen. Choose a time-based split, build a seasonal baseline and examine the largest errors before comparing models.",
    title: "Give your forecast a week it hasn’t seen",
    description: "Build a time-based test that mirrors the decision you want to make.",
    cover: "/assets/blog/holdout.webp", alt: "Jade tiles arranged in a sequence with the final amber tiles set apart",
    introduction: "Imagine planning how much bread to bake next Monday. When you make the decision on Sunday evening, Monday’s sales have yet to happen. Your forecasting experiment should put the model in that same position.",
    sections: [
      ["Draw a line on the calendar", "Choose a cutoff and save the next complete week for evaluation. Train on earlier dates. Build rolling averages using only information available at the forecast time, including the reporting delay if yesterday’s totals arrive late."],
      ["Give the model a rival", "Predict each day using sales from the same weekday a week earlier. This simple baseline is easy to explain and captures a weekly rhythm. Calculate the average absolute error for both forecasts on the held-out days."],
      ["Read the misses", "Look at the largest errors alongside the calendar. A holiday or a stockout changes what the recorded sales mean. Repeat the comparison at several earlier cutoffs before drawing conclusions about performance across a season."],
    ],
  },
  {
    slug: "why-a-join-doubled-your-total", topic: "data-and-ml", category: "SQL",
    searchDescription: "Investigate an inflated sales total after a SQL join. Trace one order through the tables, check the grain of the data and verify the corrected dashboard figure.",
    title: "The join worked. Why did revenue double?",
    description: "Trace a dashboard discrepancy back to one order.",
    cover: "/assets/story/analysis.webp", alt: "An analyst checking figures on a printed chart",
    introduction: "An order worth $60 has two shipments. Joining the order row to both shipment rows produces two rows with the same $60. The query runs successfully, yet a sum now reports $120.",
    sections: [
      ["Name what one row means", "Write down the grain of both tables before joining. Orders may have one row per purchase while shipments have one row per dispatch. Count rows and distinct order IDs in each source."],
      ["Follow a single purchase", "Choose an order with a split shipment and list the rows produced by the join. If you want a result per order, aggregate the shipment information to one row per order first. Keep the original order amount at that same level."],
      ["Leave a check behind", "Compare the revenue total before and after the join for the same set of orders. Include a case with no shipment and another with two. A repeatable check catches the next table change before it reaches a dashboard."],
    ],
  },
  {
    slug: "choose-a-denominator", topic: "data-and-ml", category: "Analytics",
    searchDescription: "Compare return counts and return rates before ranking products. Choose a denominator that matches the business question and explain what changes in the chart.",
    title: "The most returned product depends on the question",
    description: "Choose between a count and a rate before building the chart.",
    cover: "/assets/story/notebook.jpg", alt: "A project team sketching ideas beside a laptop",
    introduction: "In a practice dataset, one product has 30 returns across 1,000 sales. Another has eight returns across 40 sales. The first creates more parcels for the warehouse. The second sends a larger share of its purchases back.",
    sections: [
      ["Start with the reader", "A warehouse lead estimating handling work needs return counts. A buyer investigating product quality may start with return rates. State the decision at the top of your analysis before choosing a measure."],
      ["Match the units", "Those example rates are 3% and 20%. Count returned units against sold units, or returned orders against orders. Give each group the same opportunity to return an item by using comparable purchase dates and return windows."],
      ["Show the size of the evidence", "Display the counts beside the percentage. With only 40 sales, one additional return would change the second rate by 2.5 percentage points. That context helps a buyer decide whether to inspect the product or collect more observations."],
    ],
  },
  {
    slug: "walk-someone-through-a-project", topic: "careers", category: "Interviews",
    searchDescription: "Prepare a five-minute portfolio walkthrough for a technical interview. Explain the decision, the evidence behind it and what you would investigate next.",
    title: "Walk someone through a project in five minutes",
    description: "A rehearsal for talking through a technical decision.",
    cover: "/assets/experience/code-review.jpg", alt: "Two developers reviewing a project together",
    introduction: "A portfolio link shows what you shipped. An interview gives you a chance to explain why the work took the shape it did. Prepare a short walkthrough around one decision you can defend.",
    sections: [
      ["Open with the job to be done", "In the first minute, name the person who needed the work and the question they faced. Show the finished chart or application early so the rest of the story has a destination."],
      ["Zoom in on one choice", "Spend the middle of the conversation on a choice with consequences. Explain why you used a weekly baseline, changed a join, or rejected a misleading metric. Show the evidence you used at the time."],
      ["Give the listener a way in", "Close with one limitation and a concrete next check. Rehearse with a friend who can interrupt. If they ask a question you cannot answer, write it down and use it to improve the project notes."],
    ],
  },
  {
    slug: "choose-your-data-and-ai-path", topic: "inside-redwood", category: "Program guide",
    searchDescription: "Compare data analytics, data science and AI engineering through one set of sales records. See how each role uses the same data to answer a different question.",
    title: "Which Data & AI path fits the work you want to do?",
    description: "One set of sales records, three very different projects.",
    cover: "/assets/story/planning.webp", alt: "A woman organizing project ideas on a glass wall",
    introduction: "Start with a question you’d like to answer. The same set of sales records can lead to three different projects.",
    sections: [
      ["What changed last month?", "An analyst might join orders with returns in SQL, then build a dashboard to show which products drove the change. If that sounds like your kind of work, explore Data Analytics & AI."],
      ["What are we likely to sell next month?", "A data scientist might train a demand forecast on earlier orders, hold back the latest month, and compare predictions with actual sales. Data Science & Artificial Intelligence builds toward that kind of experiment."],
      ["How could someone ask the system directly?", "An AI engineer might build an assistant that finds the right report and cites it in the answer. Testing retrieval and deploying the service are part of the work. Applied AI Engineering is the path for tech professionals who want to build those systems."],
    ],
  },
  {
    slug: "bring-a-question-to-office-hours", topic: "inside-redwood", category: "Learning practice",
    searchDescription: "Prepare for a code review or office hour with a small reproducible example. Bring the expected behavior, one hypothesis and a way to test the eventual fix.",
    title: "What to bring to a code review",
    description: "Give your reviewer a small example they can reason through with you.",
    cover: "/assets/story/review.webp", alt: "Two people discussing code displayed on a monitor",
    introduction: "A review gets interesting when both people can see the same puzzle. Bring the smallest piece of your project that shows the behavior you want to understand.",
    sections: [
      ["Make it repeatable", "For a query that produces extra rows, bring a tiny table and the query that reproduces the issue. Remove personal information and credentials. Write the output you expected next to the output you actually got."],
      ["Bring one hypothesis", "Try to explain the mismatch in a sentence. Even an incomplete explanation gives the reviewer something to test with you. Keep track of the checks you have already tried so the session starts where you left off."],
      ["Keep the example", "After the review, rerun the small case yourself. Turn it into a regression check or a note in your project. The most useful souvenir from a review is a way to recognize the same problem next time."],
    ],
  },
  {
    slug: "ship-a-notebook-someone-can-run", topic: "inside-redwood", category: "Project practice",
    searchDescription: "Prepare a data notebook for handoff. Restart from a clean session, include a shareable input and ask a teammate to reproduce your results from the instructions.",
    title: "Hand off a notebook someone else can run",
    description: "A practical finishing pass for a portfolio project.",
    cover: "/assets/story/prototype.webp", alt: "Developers working side by side at a shared desk",
    introduction: "Your chart looks finished. Now imagine handing the notebook to a teammate on a different laptop. Could they reproduce the answer, find the inputs, and understand what to change?",
    sections: [
      ["Start from a clean session", "Restart the kernel and run the notebook from the first cell. A variable left behind from an earlier experiment can make a broken notebook look healthy. Replace local file paths with paths relative to the project."],
      ["Leave a small input", "Include a shareable sample and explain its columns. State the expected output for that sample. A reviewer should be able to check the calculation before downloading a large dataset or setting up a service."],
      ["Ask for a cold run", "Give a teammate the project link and let them try it with the written instructions. Note the first point where they need your help. Fix that step, then ask them to repeat it from a clean start."],
    ],
  },
];

export const articles = catalog.filter(article => article.status !== "draft");
export const featuredArticles = articles.filter(article => guides.some(guide => guide.slug === article.slug));
