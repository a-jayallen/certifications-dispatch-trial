window.COURSE = {
 "number": "1",
 "title": "Sample Module: The Dev Harness",
 "guideId": "",
 "sections": [
  {
   "title": "The Dev Harness",
   "pages": [
    {
     "id": "module-1-01-text-and-callouts",
     "title": "Text, Tables and Callouts",
     "kind": "content",
     "blocks": [
      {
       "t": "html",
       "html": "<h2>What the dev harness does</h2>"
      },
      {
       "t": "callout",
       "kind": "info",
       "title": "Dispatch update test",
       "html": "<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. This text arrived in content version trial-update-1, with no new upload to WorkRamp.</p>"
      },
      {
       "t": "html",
       "html": "<p>Each Platform Extensions lab runs on two hosts. Mattermost runs on one. Everything that stands in for your own systems runs on the other, called the workbench.</p>\n<p><img src=\"images/dev-harness.svg\" alt=\"The dev harness: Mattermost and PostgreSQL on one host, the lab service, your handler and three mocks on the workbench\" /></p>\n<table>\n<thead>\n<tr>\n<th>Component</th>\n<th>Stands in for</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Mock threat feed</td>\n<td>Your SIEM or alerting platform</td>\n</tr>\n<tr>\n<td>Mock intel API</td>\n<td>A threat intelligence vendor API</td>\n</tr>\n<tr>\n<td>Mock LLM</td>\n<td>A model behind the Agents plugin</td>\n</tr>\n</tbody>\n</table>"
      },
      {
       "t": "callout",
       "kind": "warning",
       "title": "Grading uses behavior",
       "html": "<p>Each check fires a real alert and inspects what Mattermost did with it. Editing the source until it looks right does not pass a check.</p>"
      },
      {
       "t": "callout",
       "kind": "tip",
       "title": "",
       "html": "<p>Run <code>npm run typecheck</code> in <code>/home/learner/handler</code> to confirm your code compiles. The editor's underlines do not reflect the real build.</p>"
      },
      {
       "t": "callout",
       "kind": "info",
       "title": "Notes",
       "html": "<p>A callout with no title is allowed, as the tip above shows.</p>"
      },
      {
       "t": "html",
       "html": "<h2>The integration path</h2>"
      },
      {
       "t": "html",
       "html": "<div class=\"stages\" role=\"img\" aria-label=\"5 modules: Incoming webhooks, Outgoing webhooks, Slash commands, Actions and dialogs, Plugins\"><div class=\"stage\"><span>Module 1</span><strong>Incoming webhooks</strong></div><div class=\"stage\"><span>Module 2</span><strong>Outgoing webhooks</strong></div><div class=\"stage\"><span>Module 3</span><strong>Slash commands</strong></div><div class=\"stage\"><span>Module 4</span><strong>Actions and dialogs</strong></div><div class=\"stage\"><span>Module 5</span><strong>Plugins</strong></div></div>"
      },
      {
       "t": "html",
       "html": "<p>Code blocks keep their formatting, and <code>:::</code> inside a fence is not read as a block:</p>\n<pre><code class=\"language-bash\">fire-alert.sh --severity CRITICAL\n</code></pre>"
      }
     ]
    },
    {
     "id": "module-1-02-accordions-and-flip-cards",
     "title": "Accordions and Flip Cards",
     "kind": "content",
     "blocks": [
      {
       "t": "html",
       "html": "<p>Open every accordion section and flip every card to unlock the next page.</p>"
      },
      {
       "t": "accordion",
       "items": [
        {
         "title": "Mock threat feed",
         "html": "<p>Fires alerts into Mattermost through your incoming webhook. Trigger it by hand with <code>fire-alert.sh</code> instead of waiting for a real event.</p>"
        },
        {
         "title": "Mock intel API",
         "html": "<p>Answers indicator lookups for the <code>/threat</code> slash command. It holds a fixed set of indicators, and returns 404 for the rest.</p>"
        },
        {
         "title": "Lab Inspector",
         "html": "<p>Shows every request in both directions, live. Production has no equivalent: it exists so you can see what Mattermost sent and what you sent back.</p>"
        }
       ]
      },
      {
       "t": "html",
       "html": "<h2>Common mistakes</h2>"
      },
      {
       "t": "flip",
       "front": "<p>Callback URL set to <code>localhost</code></p>",
       "back": "<p>Mattermost calls the URL from the server process. <code>localhost</code> there is the Mattermost host, not the workbench. Use <code>http://workbench:4000/...</code>.</p>"
      },
      {
       "t": "flip",
       "front": "<p>Empty fallback text</p>",
       "back": "<p>Push notifications show the fallback text. Leave it empty and the on-call analyst gets a blank notification.</p>"
      }
     ]
    },
    {
     "id": "module-1-03-interactives",
     "title": "Interactive Exercises",
     "kind": "content",
     "blocks": [
      {
       "t": "html",
       "html": "<h2>Walk through the dev harness</h2>"
      },
      {
       "t": "walkthrough",
       "title": "The dev harness, one part at a time",
       "intro": "Select a highlighted area or use Next step. View every step to continue.",
       "image": "images/dev-harness.svg",
       "alt": "Dev harness topology",
       "steps": [
        {
         "title": "Mattermost",
         "spot": [
          5,
          9.5,
          32.5,
          26.2
         ],
         "html": "<p>The server you extend. You sign in to it in the <strong>Mattermost</strong> tab with system admin rights.</p>"
        },
        {
         "title": "PostgreSQL",
         "spot": [
          5,
          64.3,
          32.5,
          21.4
         ],
         "html": "<p>Mattermost's database. You never touch it in these labs.</p>"
        },
        {
         "title": "Lab service and Lab Inspector",
         "spot": [
          50,
          11.9,
          42.5,
          16.7
         ],
         "html": "<p>Receives Mattermost's calls on port 4000, records them for the Lab Inspector, and passes them to your handler.</p>"
        },
        {
         "title": "Your handler",
         "spot": [
          50,
          35.7,
          20,
          19
         ],
         "html": "<p>The only code you write in Modules 2 to 5. It lives in <code>~/handler</code>.</p>"
        },
        {
         "title": "The mocks",
         "spot": [
          50,
          64.3,
          42.5,
          19
         ],
         "html": "<p>The threat feed, intel API and LLM. They need no accounts, keys or network egress.</p>"
        }
       ]
      },
      {
       "t": "html",
       "html": "<h2>Yours or the dev harness?</h2>"
      },
      {
       "t": "sort",
       "title": "Sort each component",
       "prompt": "Decide whether you build it in the labs, or the dev harness provides it.",
       "buckets": [
        "You build it",
        "Dev harness"
       ],
       "items": [
        {
         "text": "The incoming webhook payload",
         "bucket": "You build it",
         "why": "You write it in <code>alert-payload.ts</code> in Module 2."
        },
        {
         "text": "The mock threat feed",
         "bucket": "Dev harness",
         "why": "It stands in for your SIEM."
        },
        {
         "text": "The /threat command handler",
         "bucket": "You build it",
         "why": ""
        },
        {
         "text": "The Lab Inspector",
         "bucket": "Dev harness",
         "why": "It has no production equivalent."
        }
       ]
      },
      {
       "t": "html",
       "html": "<h2>Check the server from the terminal</h2>"
      },
      {
       "t": "terminal",
       "title": "Try it: ping the server",
       "intro": "Run the command in this simulated terminal.",
       "host": "learner@workbench: ~",
       "prompt": "learner@workbench:~$",
       "welcome": "Type the command and press Enter.",
       "doneMessage": "The server answered. Every lab starts by confirming Mattermost is up.",
       "steps": [
        {
         "title": "Ping Mattermost",
         "goal": "Call the system ping endpoint on mattermost:8065 and print the status field with jq.",
         "command": "curl -s http://mattermost:8065/api/v4/system/ping | jq -r .status",
         "accept": [
          "curl -s http://mattermost:8065/api/v4/system/ping | jq -r .status",
          "curl -s http://mattermost:8065/api/v4/system/ping | jq -r '.status'"
         ],
         "output": [
          {
           "text": "OK",
           "delay": 600
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Hands-On",
   "pages": [
    {
     "id": "module-1-04-lab",
     "title": "Lab Exercise",
     "kind": "lab",
     "blocks": [
      {
       "t": "html",
       "html": "<p>The lab opens in a new tab. Complete every challenge to finish the module.</p>"
      },
      {
       "t": "lab",
       "url": "https://play.instruqt.com/embed/mattermost/tracks/platform-extensions-2-incoming-webhooks",
       "track": "platform-extensions-2-incoming-webhooks",
       "token": "missing-token",
       "finishText": "ⓘ Please return to the certification portal to complete the module."
      }
     ]
    }
   ]
  },
  {
   "title": "Knowledge Check",
   "pages": [
    {
     "id": "module-1-quiz",
     "title": "Quiz",
     "kind": "quiz",
     "blocks": [
      {
       "t": "mc",
       "id": "module-1-quiz-q1",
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
       "id": "module-1-quiz-q2",
       "question": "Which components does the dev harness provide? Select two.",
       "subtext": "",
       "hint": "You write the code in ~/handler.",
       "explanation": "The feed and the Inspector are scaffolding. The handler is yours.",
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
       "id": "module-1-quiz-q3",
       "question": "The Lab Inspector has an equivalent in a production Mattermost deployment.",
       "subtext": "",
       "hint": "Why does the lab need it?",
       "explanation": "It exists only so you can see both sides of every request in the lab.",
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
       "id": "module-1-quiz-q4",
       "question": "Match each mock to what it stands in for.",
       "subtext": "",
       "hint": "Each mock replaces one outside system.",
       "explanation": "Each mock removes the need for an account, key or network egress.",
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
       "t": "written",
       "id": "module-1-quiz-q5",
       "question": "A customer's SOC wants to try the alert integration on an air-gapped network. Which parts of the dev harness would they replace, and with what?",
       "subtext": "",
       "hint": "Think about what the mocks stand in for.",
       "modelAnswer": "Replace the mock feed with their SIEM, the intel API with an on-premises intel source, and the mock LLM with a model they host inside the enclave."
      }
     ]
    }
   ]
  }
 ],
 "config": {
  "testMode": true,
  "passMark": 0,
  "package": "sample-course.sample-module-the-dev-harness",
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
