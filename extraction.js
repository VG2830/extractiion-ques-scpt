// const axios = require("axios");
// const { DOMParser } = require("xmldom");

// // ============================
// // CONFIG
// // ============================

// const QUESTION_API =
//   "https://coreapi.onexamination.com/api/grouplearning/question/21229138/83960?loader=show";

// const ANSWER_API_BASE =
//   "https://coreapi.onexamination.com/api/grouplearning/SaveAnswer?loader=show"; 
// // Example final format: https://api.on.com/api/group/answer/{questionId}

// const HEADERS = {
//         "Content-Type": "application/json; charset=utf-8",
//         "cookie":"AWSALB=e8MP9lkemopYYkHilCgEXP6DS+Gpz6kbxmTd1sKxtPsLm+Jz+FBscThJP4nP7kEsYRAvJ/L0mn/5mJZCuBSs6rtR8dXt5wMXgRu77Z3NkMKedP0fWX3WvNLmAfsZ; AWSALBCORS=e8MP9lkemopYYkHilCgEXP6DS+Gpz6kbxmTd1sKxtPsLm+Jz+FBscThJP4nP7kEsYRAvJ/L0mn/5mJZCuBSs6rtR8dXt5wMXgRu77Z3NkMKedP0fWX3WvNLmAfsZ",
//         "Accept": "*/*",
//         "x-powered-by":"ASP.NET",
//         "authtoken":"05af2d7c-e797-4f43-8af3-99d2e50cafcf",
//         "set-cookie":"AWSALBCORS=KGqfRlNp/eH7hLFhZUpeGfTXbTjeHPaj1MghPP7m8e1KS0JsZ4QcRYPK8oWfn+30bpkO4sNc4aQxBysK0hB14Qk3eL4yJb9JmVpRxYb6qiv4YieAYzayZJChsRuU; Expires=Sat, 06 Dec 2025 04:52:53 GMT; Path=/; SameSite=None; Secure",
//         "set-cookie": "AWSALB=KGqfRlNp/eH7hLFhZUpeGfTXbTjeHPaj1MghPP7m8e1KS0JsZ4QcRYPK8oWfn+30bpkO4sNc4aQxBysK0hB14Qk3eL4yJb9JmVpRxYb6qiv4YieAYzayZJChsRuU; Expires=Sat, 06 Dec 2025 04:52:53 GMT; Path=/"
// };

// // ============================
// // MAIN
// // ============================

// async function start() {
//   try {
//     console.log("\n⏳ Loading all questions...\n");

//     // 1️⃣ FETCH ALL QUESTIONS
//     const qRes = await axios.get(QUESTION_API, { headers: HEADERS });
//     const questions = qRes.data.assessmentDetails.assessmentQuestions;

//     console.log(`✅ Loaded ${questions.length} questions\n`);

//     for (const q of questions) {
    
//       const qid = q.qid;
//       const assessmentId=q.AssessmentId;
//       const xml = q.xml;
      
//       // =====================================
//       // 2️⃣ CALL ANSWER API FOR THIS QUESTION
//       // =====================================

//     //   const answerUrl = `${ANSWER_API_BASE}${qid}`;
//       let correctOptionIds = [];
      

//       // =====================================
//       // 3️⃣ PARSE XML
//       // =====================================

//       const parser = new DOMParser();
//       const xmlDoc = parser.parseFromString(xml, "text/xml");

//       const questionText = xmlDoc
//         .getElementsByTagName("qTxt")[0]
//         .textContent.trim();

//       const options = Array.from(xmlDoc.getElementsByTagName("o")).map((op) => ({
//         id: parseInt(op.getAttribute("id")),
//         text: op.getElementsByTagName("oTxt")[0].textContent.trim(),
//       }));
//     //   const randomOption = options[Math.floor(Math.random() * options.length)];


//       console.log("=================================");
//       console.log(`QUESTION ID: ${qid}`);
//       console.log(`QUESTION: ${questionText}\n`);

//       console.log("OPTIONS:");
//       options.forEach((o) =>
//         console.log(`- ${o.text}  (ID: ${o.id})`)
//       );

//       // =====================================
//       // 4️⃣ RANDOMLY PICK ONE OPTION
//       // =====================================

//       const randomOption =
//         options[Math.floor(Math.random() * options.length)];
//        const payload = {
//         AssessmentId: assessmentId,
//         qid: qid,
//         UIAnswerRequestDTO: randomOption.id
//       };
//         try {

//         const aRes = await axios.post(ANSWER_API_BASE,payload, { headers: HEADERS });

//         // Expected structure:
//         // { "correctOptionIds": [378182, 378183] }
//         correctOptionIds = aRes.data.correctOptionIds || [];

//       } catch (err) {
//         console.log(`⚠️ No answers found for question ${qid}`);
//       }
//       console.log(`\n👉 Random Option Selected: ${randomOption.text}`);

//       // =====================================
//       // 5️⃣ CHECK RIGHT OR WRONG (using Answer API)
//       // =====================================

//       if (correctOptionIds.includes(randomOption.id)) {
//         console.log("✅ RESULT: CORRECT ANSWER!");
//       } else {
//         console.log("❌ RESULT: WRONG ANSWER!");
//       }

//       console.log("\n-----------------------------------\n");
//     }
//   } catch (err) {
//     console.error("❌ ERROR:", err.message);
//   }
// }

// start();

const axios = require("axios");
const { DOMParser } = require("xmldom");

const fs = require('fs');

const QUESTION_API =
  "https://coreapi.onexamination.com/api/grouplearning/question/21233025/85917?loader=show";

const ANSWER_API =
  "https://coreapi.onexamination.com/api/grouplearning/SaveAnswer?loader=show"; 

const HEADERS = {
   "Content-Type": "application/json; charset=utf-8",
        "cookie":"AWSALB=e8MP9lkemopYYkHilCgEXP6DS+Gpz6kbxmTd1sKxtPsLm+Jz+FBscThJP4nP7kEsYRAvJ/L0mn/5mJZCuBSs6rtR8dXt5wMXgRu77Z3NkMKedP0fWX3WvNLmAfsZ; AWSALBCORS=e8MP9lkemopYYkHilCgEXP6DS+Gpz6kbxmTd1sKxtPsLm+Jz+FBscThJP4nP7kEsYRAvJ/L0mn/5mJZCuBSs6rtR8dXt5wMXgRu77Z3NkMKedP0fWX3WvNLmAfsZ",
        "Accept": "*/*",
        "x-powered-by":"ASP.NET",
        "authtoken":"05af2d7c-e797-4f43-8af3-99d2e50cafcf",
        "set-cookie":"AWSALBCORS=KGqfRlNp/eH7hLFhZUpeGfTXbTjeHPaj1MghPP7m8e1KS0JsZ4QcRYPK8oWfn+30bpkO4sNc4aQxBysK0hB14Qk3eL4yJb9JmVpRxYb6qiv4YieAYzayZJChsRuU; Expires=Sat, 06 Dec 2025 04:52:53 GMT; Path=/; SameSite=None; Secure",
        "set-cookie": "AWSALB=KGqfRlNp/eH7hLFhZUpeGfTXbTjeHPaj1MghPP7m8e1KS0JsZ4QcRYPK8oWfn+30bpkO4sNc4aQxBysK0hB14Qk3eL4yJb9JmVpRxYb6qiv4YieAYzayZJChsRuU; Expires=Sat, 06 Dec 2025 04:52:53 GMT; Path=/"
};



async function start() {
  try {
    console.log("\n⏳ Loading questions...\n");

    // 1️⃣ LOAD ALL QUESTIONS
    const qRes = await axios.get(QUESTION_API, { headers: HEADERS });
    const questions = qRes.data.assessmentDetails.assessmentQuestions;

    console.log(`✅ Loaded ${questions.length} questions\n`);
    let count=0;
    // Loop through each question
    const finalOutput = [];
    for (const q of questions) {
    if(count===3) break;
      const qid = q.qid;
      const assessmentId = q.assessmentId;
      const xml = q.xml;
      
      // 2️⃣ Parse XML to get question + options
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xml, "text/xml");

 
      const questionText = xmlDoc.getElementsByTagName("qTxt")[0].textContent.trim();

      // Extract options
      const options = Array.from(xmlDoc.getElementsByTagName("o")).map(op => ({
        id: parseInt(op.getAttribute("id")),
        text: op.getElementsByTagName("oTxt")[0].textContent.trim()
      }));

      console.log("============================================");
      console.log(`QUESTION ID: ${qid}`);
      console.log(`QUESTION: ${questionText}`);
      console.log("\nOPTIONS:");
      options.forEach(op => {
        console.log(`- ${op.text} (ID: ${op.id})`);
      });

      
      const randomOption = options[Math.floor(Math.random() * options.length)];
      console.log("Randomly selected option with  id and option",randomOption);
     
      const payload = {
        AssessmentId: assessmentId,
        qid: qid,
        UIAnswerRequestDTO: [{optionsID:randomOption.id }]
      };
      // const payload = {
      //   AssessmentId: 21232780,
      //   qid: 84488,
      //   UIAnswerRequestDTO: [{optionsID:371870}]
      // };
    

      let isCorrect = false;

      try {
        const ansResponse = await axios.post(ANSWER_API, payload, { headers: HEADERS });
        // console.log("answer api working ");
        console.log("============================================");
        let correctOptionBoolean = ansResponse.data.isCorrect; 
       
        const resData = ansResponse.data;

        if (resData.correctOption && resData.correctOption.length > 0) {
          const correctAnswerId = resData.correctOption[0].optionId;
           console.log("Correct Answer Option ID:", correctAnswerId);
         } else {
            console.log("No correct option found");
          }

        
         
        if (correctOptionBoolean === true) {
          isCorrect = true;
          console.log("true");
        }
          //  console.log("working");
const correctAnswerId = resData.correctOption[0].optionId;
            finalOutput.push({
        assessmentId: assessmentId,
        questionId: qid,
        question: questionText,
        options: options,
        selectedOption: randomOption.id,
        correctOption: correctAnswerId
      });
      }
       catch (err) {
       
        console.log(" Error calling Answer API:", err.message);
      }
       
      // 5️⃣ FINAL RESULT
      if (isCorrect) {
        console.log(" RESULT: CORRECT ANSWER!");
      } else {
        console.log(" RESULT: WRONG ANSWER!");
      }

      console.log("--------------------------------------------\n");
      count++;
    }
     console.log(JSON.stringify(finalOutput, null, 2));
      fs.writeFileSync(
    "questions.json",
    JSON.stringify(finalOutput, null, 2),
    "utf-8"
  );
  } catch (err) {
    
    console.error(" ERROR:", err.message);
  }
  
}

start();
