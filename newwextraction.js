const fs = require("fs");
const axios = require("axios");

// -------------------------------------------
// STEP 1: FETCH INITIAL BULK QUESTIONS
// -------------------------------------------
async function fetchBulkQuestions(initialQid) {
  console.log("Fetching bulk questions...");

  const res = await axios.post("https://your-api/question", {
    qid: initialQid
  });

  const questions = res.data.questions; // assume API returns list as: data.questions

  const formatted = questions.map(q => ({
    assessmentId: q.assessmentId,
    qid: q.qid,
    question: q.questionText,
    options: q.options.map(o => ({
      id: o.optionId,
      text: o.optionText
    }))
  }));

  fs.writeFileSync("./all_questions_raw.json", JSON.stringify(formatted, null, 2));

  console.log("✅ Saved all_questions_raw.json with", formatted.length, "questions");
  return formatted;
}

// -------------------------------------------
// STEP 2: READ RAW QUESTIONS AND FETCH DETAILS
// -------------------------------------------
async function fetchDetailedQuestions() {
  console.log("Reading raw question list...");
  const raw = JSON.parse(fs.readFileSync("./all_questions_raw.json", "utf8"));

  console.log("Fetched", raw.length, "QIDs. Sending parallel API calls...");

  const results = await Promise.all(
    raw.map(async (q) => {
      try {
        const res = await axios.post("https://your-api/question", {
          qid: q.qid
        });

        const d = res.data;

        // API returns correct answers + explanation
        return {
          assessmentId: q.assessmentId,
          qid: q.qid,
          question: d.questionText,
          options: d.options.map(o => ({
            id: o.optionId,
            text: o.optionText
          })),
          explanation: d.explanation || "",
          randomSelected: d.randomSelectedOptionId || null,
          correctOptions: d.correctOptionIds || []
        };
      } catch (err) {
        console.error("❌ Error fetching details for QID", q.qid, err.message);
        return null;
      }
    })
  );

  const filtered = results.filter(r => r !== null);

  fs.writeFileSync("./final_questions.json", JSON.stringify(filtered, null, 2));

  console.log("✅ Saved final_questions.json with full question data");
}

// -------------------------------------------
// MAIN EXECUTION
// -------------------------------------------
async function run() {
  // STEP 1 — Fetch bulk questions (first call)
  await fetchBulkQuestions(12345); // your first qid

  // STEP 2 — Fetch detailed questions using stored question IDs
  await fetchDetailedQuestions();
}

run();
