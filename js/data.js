const SKILLS = {
  backend: [
    { name: "C#", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" },
    { name: ".NET", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg" },
    { name: "C", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
    { name: "C++", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
    { name: "REST APIs", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
    { name: "Microservices", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  ],
  cloud: [
    { name: "AWS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg" },
    { name: "Lambda", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
    { name: "Terraform", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg" },
    { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "CI/CD", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg" },
  ],
  db: [
    { name: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    { name: "DynamoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dynamodb/dynamodb-original.svg" },
    { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "Cosmos DB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
    { name: "Postman", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
    { name: "GSAP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gsap/gsap-original.svg" },
  ],
};

const PROJECTS = [
  {
    title: "Secure PII Processing Platform",
    description:
      "Architected .NET microservices to securely unmask and process PII data for millions of global customers in strict GDPR and PCI-DSS compliance.",
    techStack: [".NET", "AWS", "Lambda", "OAuth2"],
    gradient: "linear-gradient(135deg, #7c3aed, #2563eb)",
    links: { github: "#", live: "#" },
  },
  {
    title: "Event-Driven Invoice Generation",
    description:
      "Built serverless invoice generation using SNS → SQS triggers, enabling reliable high-throughput asynchronous billing execution.",
    techStack: ["Lambda", "SNS", "SQS", ".NET"],
    gradient: "linear-gradient(135deg, #dc2626, #7c3aed)",
    links: { github: "#", live: "#" },
  },
  {
    title: "Observability & Alerting Pipeline",
    description:
      "Designed CloudWatch/SNS/Opsgenie pipeline with automated alerting, reducing MTTR by 40% for critical billing microservices.",
    techStack: ["CloudWatch", "Opsgenie", "SNS", "Terraform"],
    gradient: "linear-gradient(135deg, #0891b2, #4f46e5)",
    links: { github: "#", live: "#" },
  },
  {
    title: "Infrastructure Automation",
    description:
      "Spearheaded Terraform-based infrastructure automation for consistent, repeatable deployments across multiple AWS accounts.",
    techStack: ["Terraform", "AWS", "IaC", "VPC"],
    gradient: "linear-gradient(135deg, #ea580c, #db2777)",
    links: { github: "#", live: "#" },
  },
  {
    title: "Serverless Billing Services",
    description:
      "Delivered serverless .NET/AWS Lambda services and low-latency REST APIs handling millions of monthly billing transactions.",
    techStack: ["Lambda", ".NET", "REST", "API Gateway"],
    gradient: "linear-gradient(135deg, #16a34a, #2563eb)",
    links: { github: "#", live: "#" },
  },
  {
    title: "Real-Time Alert Framework",
    description:
      "Built backend frameworks for real-time alerts, improving notification reliability by 30% across billing platforms.",
    techStack: ["C#", "SQL", "Caching", "Monitoring"],
    gradient: "linear-gradient(135deg, #9333ea, #0ea5e9)",
    links: { github: "#", live: "#" },
  },
];

const CERTIFICATES = [
  {
    name: "Cloud-Native Backend Architecture",
    place: "CSG International",
    date: "2023 – Present",
    description:
      "Architecting .NET microservices, serverless AWS systems, and event-driven pipelines for regulated billing platforms.",
  },
  {
    name: "GDPR & PCI-DSS Compliance Engineering",
    place: "Enterprise Billing Domain",
    date: "2023 – Present",
    description:
      "Secure PII processing, OAuth2/JWT API design, and VPC-peering for compliant data handling at scale.",
  },
  {
    name: "AWS Serverless Development",
    place: "Production Systems",
    date: "2020 – 2023",
    description:
      "Lambda, SNS/SQS, API Gateway, and CloudWatch for high-throughput serverless billing microservices.",
  },
  {
    name: "Infrastructure as Code (Terraform)",
    place: "Multi-Account AWS",
    date: "2023 – Present",
    description:
      "Automated environment provisioning and repeatable deployments across AWS accounts.",
  },
  {
    name: "Legacy Modernization",
    place: "Amdocs",
    date: "2016 – 2018",
    description:
      "Migrated COBOL billing components to C, reducing maintenance effort and operational cost.",
  },
  {
    name: "Distributed Systems & Microservices",
    place: "9+ Years Experience",
    date: "2016 – Present",
    description:
      "End-to-end ownership of scalable backend systems in telecom and billing domains.",
  },
];

const ROLES = [
  "Senior Backend Engineer",
  "AWS Cloud Specialist",
  ".NET Microservices Architect",
  "Serverless Developer",
  "Distributed Systems Engineer",
];
