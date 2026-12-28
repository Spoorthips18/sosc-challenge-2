1.Which tool and which model did you use? Add the Hugging Face link of the model.
->opencode tool
->DeepSeek V4.1 Flash 1214 Free
https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214

2.Which prompt helped you the most, and why? Paste the prompt.

Final regression testing is complete. All 10 original manual cases passed their core acceptance criteria, all UI checks passed, and offline functionality was verified. However, an unseen mixed-feedback test revealed a missed requirement.

Input:

"The feature looks good overall. Please add error handling for failed API requests and avoid hardcoding the API timeout. Adding more inline comments is optional. Do not squash the commits because we need to preserve the contribution history."

Actual output:

1. Replace hardcoded values with named constants.
2. Add or update code comments.
3. Do not squash the commits.

The error-handling request is present in the original quoted comment but is completely absent from the generated title, explanation and actionable steps.

Investigate the root cause. Determine whether this is an unsupported intent, a clause-segmentation problem, or another issue. Propose a minimal, generalized fix that prevents explicit actionable requests from being silently lost.

Do not hardcode the exact test input. Preserve all existing P0, P1 and P2 functionality and the 34 automated tests. Keep the current UI and offline architecture unchanged.

""I really enjoyed testing PlainPR by giving it different types of reviewer feedback and checking its responses. Even though all 34 automated tests had passed, I noticed that the tool was missing one of the reviewer's instructions. This prompt helped me find and fix the actual problem without breaking the existing features. I was really happy to see all 37 tests pass after the fix. This experience taught me that we should not completely rely on AI and that manual testing can help us discover issues that automated tests might miss.""

3. When was the AI wrong? How did you find out, and what did you do?
During manual testing, I found that the application was not correctly understanding negative instructions like “Do not rebase” and “Do not squash the commits.” I noticed this when I compared the original reviewer feedback with the generated instructions. I reported the issue to the AI and asked it to investigate the root cause and fix it without affecting the other features. After the changes were made, I tested the same feedback again to confirm that the problem was resolved.

4. Which important decision did you make yourself, and why?
One important decision I made was to develop and test the application step by step instead of asking the AI to fix everything at once. After each phase, I manually tested the application with different reviewer comments before moving to the next phase. I chose this approach because I wanted to make sure that fixing one problem did not create another. It also helped me understand the application's behaviour better and gave me more confidence in the final result.
