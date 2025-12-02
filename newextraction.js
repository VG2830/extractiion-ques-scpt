const axios = require("axios");
const fs = require("fs");


const MAIN_QUESTION_API =
   "https://coreapi.onexamination.com/api/grouplearning/question/21235800/83868?loader=show";


const QUESTION_DETAIL_API =
   "https://coreapi.onexamination.com/api/grouplearning/question/"; 



const headers = {
   "Content-Type": "application/json; charset=utf-8",
        "cookie":"AWSALB=e8MP9lkemopYYkHilCgEXP6DS+Gpz6kbxmTd1sKxtPsLm+Jz+FBscThJP4nP7kEsYRAvJ/L0mn/5mJZCuBSs6rtR8dXt5wMXgRu77Z3NkMKedP0fWX3WvNLmAfsZ; AWSALBCORS=e8MP9lkemopYYkHilCgEXP6DS+Gpz6kbxmTd1sKxtPsLm+Jz+FBscThJP4nP7kEsYRAvJ/L0mn/5mJZCuBSs6rtR8dXt5wMXgRu77Z3NkMKedP0fWX3WvNLmAfsZ",
        "Accept": "*/*",
        "x-powered-by":"ASP.NET",
        "authtoken":"05af2d7c-e797-4f43-8af3-99d2e50cafcf",
        "set-cookie":"AWSALBCORS=KGqfRlNp/eH7hLFhZUpeGfTXbTjeHPaj1MghPP7m8e1KS0JsZ4QcRYPK8oWfn+30bpkO4sNc4aQxBysK0hB14Qk3eL4yJb9JmVpRxYb6qiv4YieAYzayZJChsRuU; Expires=Sat, 06 Dec 2025 04:52:53 GMT; Path=/; SameSite=None; Secure",
        "set-cookie": "AWSALB=KGqfRlNp/eH7hLFhZUpeGfTXbTjeHPaj1MghPP7m8e1KS0JsZ4QcRYPK8oWfn+30bpkO4sNc4aQxBysK0hB14Qk3eL4yJb9JmVpRxYb6qiv4YieAYzayZJChsRuU; Expires=Sat, 06 Dec 2025 04:52:53 GMT; Path=/"
};


// STEP 1: FETCH ALL QUESTIONS & SAVE qid LIST


async function fetchAllQuestions() {
  try {
    console.log("🔄 Fetching main question list…");

    const res = await axios.get(MAIN_QUESTION_API, { headers });

    const list = res.data.assessmentDetails.assessmentQuestions.map(q => ({
      assessmentId: q.assessmentId,
      qid: q.qid
    }));

    fs.writeFileSync("part6_questions_list.json", JSON.stringify(list, null, 2));

    console.log("✔ Saved questions_list.json");
    return list;

  } catch (err) {
    console.error("❌ Failed to fetch main question list");
    console.error(err.response?.data || err);
  }
}


// STEP 2: FETCH FULL DETAIL FOR EACH QUESTION


async function fetchQuestionDetail( assessmentId,qid) {
  const url = `${QUESTION_DETAIL_API}${assessmentId}/${qid}?loader=show`;

  try {
    const res = await axios.get(url, { headers });
    console.log("inside 2 step");
   
    const questions = res.data.currentQuestion;
     const question = res.data.assessmentDetails.assessmentQuestions;

   
    const quesText=questions.questionText;
    
    const explanationText = questions.questionAnswer.explanation;
   const forOptions = questions.questionAnswer.answerItems[0].answerOptions;
    
       const option=   forOptions.map(op => ({
            id: op.id,
             text: op.text
        })
       
      );
    
      const correctOptions = questions.correctOption.map(opt => (opt.optionId));
      
    const finalObj = {
      assessmentId,
      qid,
      question: quesText,
      option,
      explanation: explanationText,
      correctOptions
    };

    return finalObj;
    
    
    

  } catch (err) {
    console.error(` Error fetching details for QID ${qid}`);
    console.error(err.response?.data || err);
    return null;
  }
}

async function main() {
  const list = await fetchAllQuestions();

  const finalData = [];

  for (const item of list) {
    console.log(`🔄 Fetching details for QID ${item.qid}...`);

    const detail = await fetchQuestionDetail(item.assessmentId,item.qid);
    

    if (detail) {
      finalData.push(detail);

      // save each question separately
      fs.writeFileSync(
        `part6_question_${item.qid}.json`,
        JSON.stringify(detail, null, 2)
      );

      console.log(` Saved question_${item.qid}.json`);
    }
  }

  // Save all questions in one big file
  fs.writeFileSync("part6_final_questions.json", JSON.stringify(finalData, null, 2));
  console.log("🎉 All done → final_questions.json generated");
}

main();
