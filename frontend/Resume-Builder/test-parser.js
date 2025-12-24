// Test the parser with sample resume text
import { parseResume } from './src/utils/parseResume.js';

const testResume = `
SUMMARY
ASRAAR JAVEED
Hyderabad • +91-6005730747 • asraar.ajo7@gmail.com • https://github.com/asraar07

SKILLS
Sales & Business Development: B2B Sales, Channel Partner Development, Technical Presentations, Client Relationship Management
Technical Expertise: HVAC Systems, Cooling Towers, Chilled Water Solutions, Energy Efficiency Technologies

EXPERIENCE
Interface Technology Pvt. Ltd.
Sales Engineer / Technical Support
01/2023 -
Developed regional sales strategies focusing on commercial buildings and industrial clients
Built and maintained relationships with consultants, HVAC contractors, and facility managers

CtrlCampus
Sales & Technical Support Engineer
02/2022 - 01/2023
Engaged with clients to provide insights on HVAC and water treatment solutions, enhancing product understanding and driving revenue growth
Created and executed comprehensive action plans to increase the client base

Xivtech.io
Technical Engineer
01/2020 - 01/2021
Validated backend services and integrated systems, ensuring consistent performance and reliability across applications
Participated in industry meetings and networking events to establish strategic partnerships

EDUCATION
Bachelor of Technology (B.Tech)
Jawaharlal Nehru Technological University
2016 - 2020
`;

const result = parseResume(testResume);
console.log("Parsed Resume:", JSON.stringify(result, null, 2));
