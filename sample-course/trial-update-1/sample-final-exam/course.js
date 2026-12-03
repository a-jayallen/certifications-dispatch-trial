window.COURSE = {
 "number": "exam",
 "title": "Sample Final Exam",
 "guideId": "",
 "sections": [
  {
   "title": "Final Exam",
   "pages": [
    {
     "id": "sample-exam",
     "title": "Final Exam",
     "kind": "quiz",
     "blocks": [
      {
       "t": "html",
       "html": "<p>Answer every question, then select Submit answers. You need 80% to pass, and you have three attempts. Each attempt asks the questions in a new order.</p>"
      },
      {
       "t": "mc",
       "id": "exam-01",
       "question": "An outgoing webhook never reaches your handler. The callback URL is http://localhost:4000/hooks/outgoing. What is the most likely cause?",
       "subtext": "",
       "hint": "Think about which process makes the call.",
       "explanation": "Mattermost calls the URL from the server process, so the address must resolve from the Mattermost host.",
       "choices": [
        {
         "id": "c1",
         "text": "The trigger word is wrong"
        },
        {
         "id": "c2",
         "text": "Mattermost resolves localhost to its own host, not the workbench"
        },
        {
         "id": "c3",
         "text": "The handler token is wrong"
        }
       ],
       "correct": [
        "c2"
       ],
       "multi": false
      },
      {
       "t": "mc",
       "id": "exam-02",
       "question": "Which components does the dev harness provide? Select two.",
       "subtext": "",
       "hint": "",
       "explanation": "",
       "choices": [
        {
         "id": "c1",
         "text": "The mock threat feed"
        },
        {
         "id": "c2",
         "text": "Your handler code"
        },
        {
         "id": "c3",
         "text": "The Lab Inspector"
        }
       ],
       "correct": [
        "c1",
        "c3"
       ],
       "multi": true
      },
      {
       "t": "mc",
       "id": "exam-03",
       "question": "The Lab Inspector has an equivalent in a production Mattermost deployment.",
       "subtext": "",
       "hint": "",
       "explanation": "",
       "choices": [
        {
         "id": "c1",
         "text": "True"
        },
        {
         "id": "c2",
         "text": "False"
        }
       ],
       "correct": [
        "c2"
       ],
       "multi": false
      },
      {
       "t": "match",
       "id": "exam-04",
       "question": "Match each mock to what it stands in for.",
       "subtext": "",
       "hint": "",
       "explanation": "",
       "pairs": [
        {
         "prompt": "Mock threat feed",
         "answer": "A SIEM or alerting platform"
        },
        {
         "prompt": "Mock intel API",
         "answer": "A threat intelligence vendor"
        },
        {
         "prompt": "Mock LLM",
         "answer": "A model behind the Agents plugin"
        }
       ]
      },
      {
       "t": "mc",
       "id": "exam-05",
       "question": "Where does the handler code you write in the lab live?",
       "subtext": "",
       "hint": "",
       "explanation": "",
       "choices": [
        {
         "id": "c1",
         "text": "In the Mattermost server"
        },
        {
         "id": "c2",
         "text": "In ~/handler on the workbench"
        },
        {
         "id": "c3",
         "text": "In the Lab Inspector"
        }
       ],
       "correct": [
        "c2"
       ],
       "multi": false
      }
     ]
    }
   ]
  }
 ],
 "config": {
  "testMode": true,
  "passMark": 0.8,
  "package": "sample-course.sample-final-exam",
  "quiz": {
   "attempts": 3,
   "shuffle": true,
   "feedback": "score",
   "hints": false
  },
  "build": {
   "time": "2026-12-03 23:12:50 UTC",
   "version": "trial-update-1",
   "by": "dispatch-trial",
   "how": "Local build",
   "command": "dispatch.py scorm/dist/update-test/sample-course/course.yml --base https://a-jayallen.github.io/certifications-dispatch-trial --channel staging --test --version trial-update-1 --out scorm/dist/update-test/out",
   "commit": "90d21b40e8ec",
   "branch": "feat/scorm-dispatch-trial",
   "uncommitted": 0,
   "mode": "test",
   "quiz": true
  }
 }
};
