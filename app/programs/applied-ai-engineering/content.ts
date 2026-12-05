export const modules = [
  {
    title: "Engineering Foundations for AI Applications",
    month: "Month 1",
    lesson: "Establish the software engineering practices required to build AI-powered applications. Work with Python application structure, API communication, asynchronous programming fundamentals, environment management, data validation, version control, and testing.",
    tools: "Python · Git · Pydantic · REST APIs · pytest",
    work: "A structured Python application that connects to an external API and validates its inputs and outputs."
  },
  {
    title: "Large Language Models and LLM APIs",
    month: "Month 1",
    lesson: "Understand how language models process information, generate responses, and interact with application systems. Explore tokenization, context windows, model capabilities, model selection, inference behavior, API integration, streaming, and model limitations.",
    tools: "LLM APIs · Hugging Face · Python",
    work: "A model-powered application that supports configurable prompts, structured interactions, and basic failure handling."
  },
  {
    title: "Prompt Engineering, Context Engineering and Structured Outputs",
    month: "Month 2",
    lesson: "Learn how to structure instructions, manage context, define output formats, and create more consistent interactions between language models and software. Explore structured outputs, JSON schemas, context construction, prompt versioning, validation, and prompt injection awareness.",
    tools: "Python · Pydantic · Structured outputs · LLM APIs",
    work: "A document-processing or information-extraction application with schema validation and repeatable evaluation cases."
  },
  {
    title: "Embeddings, Vector Databases and Knowledge Retrieval",
    month: "Month 2",
    lesson: "Understand how unstructured information can be transformed into searchable representations. Develop document ingestion pipelines, explore chunking strategies, generate embeddings, work with vector indexes, and compare retrieval approaches.",
    tools: "Embedding models · LangChain · PostgreSQL/pgvector · Approved vector databases",
    work: "A document indexing and retrieval service with documented search-quality experiments."
  },
  {
    title: "Retrieval-Augmented Generation Systems",
    month: "Month 3",
    lesson: "Design AI applications that retrieve relevant external information before generating responses. Explore retrieval pipelines, metadata filtering, hybrid search, reranking, query transformation, source attribution, and handling insufficient evidence.",
    tools: "LangChain · Embeddings · Vector databases · Reranking models",
    work: "A knowledge assistant that generates source-grounded responses from an approved collection of documents."
  },
  {
    title: "Advanced RAG and Knowledge System Architecture",
    month: "Month 3",
    lesson: "Explore architectural approaches for improving retrieval quality, handling complex queries, managing document collections, and evaluating knowledge-based applications. Study multi-stage retrieval, context optimization, retrieval routing, document lifecycle management, access filtering, and failure analysis.",
    tools: "Python · Retrieval pipelines · Vector databases · Evaluation frameworks",
    work: "An improved retrieval system with a documented comparison of retrieval strategies and evaluation results."
  },
  {
    title: "AI Agents and Tool Calling",
    month: "Month 4",
    lesson: "Understand how language models can interact with external application functionality through defined tools. Explore tool schemas, function calling, structured decision-making, state management, workflow routing, execution constraints, and human approval.",
    tools: "Python · LangChain · LangGraph · Function calling",
    work: "An AI agent that can select and use approved tools to complete a bounded technical or business task."
  },
  {
    title: "Agentic Workflows and Multi-Agent Systems",
    month: "Month 4",
    lesson: "Develop stateful AI workflows that coordinate multiple processing stages, specialized components, and controlled agent interactions. Explore graph-based orchestration, conditional routing, persistence, checkpoints, error recovery, agent collaboration, and workflow termination conditions.",
    tools: "LangGraph · Python · State management · PostgreSQL",
    work: "A multi-stage research, support, or document-processing workflow with explicit execution boundaries and evaluation."
  },
  {
    title: "Model Context Protocol and AI Tool Integration",
    month: "Month 5",
    lesson: "Understand how AI applications can communicate with external tools and resources through standardized interfaces. Explore MCP architecture, clients, servers, tools, resources, authentication concepts, authorization boundaries, and safe integration practices.",
    tools: "MCP SDK · Python · API integrations",
    work: "An MCP-enabled application that connects with an approved external tool or internal resource."
  },
  {
    title: "AI Evaluation, Observability and Security",
    month: "Month 5",
    lesson: "Learn how to assess AI application behavior using repeatable evaluation methods. Explore test datasets, retrieval metrics, groundedness, task completion, human evaluation, regression testing, tracing, latency, and token-cost measurement. Understand prompt injection, sensitive information exposure, improper output handling, excessive tool permissions, and other important AI application risks.",
    tools: "Python · pytest · Evaluation frameworks · Tracing and observability tools",
    work: "An evaluation and testing framework that identifies application failures and compares alternative engineering approaches."
  },
  {
    title: "AI Application Architecture and Deployment",
    month: "Month 6",
    lesson: "Develop the backend and infrastructure foundations required to integrate AI into practical software applications. Explore API design, authentication, data storage, caching, background processing, retries, rate limiting, secrets management, containerization, and introductory deployment practices.",
    tools: "FastAPI · PostgreSQL · Redis fundamentals · Docker · GitHub Actions fundamentals",
    work: "A containerized AI application with documented APIs, configuration, and deployment instructions."
  },
  {
    title: "Professional Capstone and AI Engineering Career Preparation",
    month: "Month 6",
    lesson: "Bring the program's engineering capabilities together in a complete AI application. Define requirements, design the architecture, integrate models and tools, evaluate behavior, implement appropriate safeguards, and document the final system. Prepare to explain the architecture, trade-offs, limitations, and engineering decisions during technical interviews.",
    tools: "Python · LangGraph · FastAPI · PostgreSQL · Docker · GitHub",
    work: "A complete AI engineering capstone with source code, system architecture documentation, evaluation results, testing documentation, and a professional demonstration."
  }
];

export const projects = [
  {
    area: "LLM ENGINEERING",
    title: "Structured Document Extraction and Classification System",
    description: "Develop an application that extracts information from documents and transforms it into validated structured outputs.",
    tools: "Python · Pydantic · FastAPI · LLM APIs"
  },
  {
    area: "RETRIEVAL-AUGMENTED GENERATION",
    title: "Enterprise Knowledge Assistant with Source Verification",
    description: "Develop an intelligent knowledge assistant that retrieves relevant information from documents and generates answers with supporting source references.",
    tools: "Python · LangChain · PostgreSQL/pgvector or an approved vector database"
  },
  {
    area: "AGENTIC AI",
    title: "Multi-Agent Research Assistant with Source Verification",
    description: "Design an agent-based research workflow that breaks a question into defined tasks, retrieves information, validates supporting sources, and produces a structured research summary.",
    tools: "Python · LangGraph · LLM APIs"
  },
  {
    area: "AI WORKFLOW AUTOMATION",
    title: "Intelligent Customer Support and Ticket Routing Agent",
    description: "Develop an AI application that interprets support requests, retrieves relevant information, identifies suitable actions, and prepares structured responses or escalation recommendations.",
    tools: "Python · LangGraph · FastAPI · PostgreSQL"
  },
  {
    area: "AI TOOL INTEGRATION",
    title: "MCP-Enabled Workspace Intelligence Assistant",
    description: "Build an application that connects an AI system with approved tools and information sources through Model Context Protocol.",
    tools: "Python · MCP SDK · FastAPI · LLM APIs"
  },
  {
    area: "AI RELIABILITY AND EVALUATION",
    title: "LLM Application Evaluation and Performance Testing Framework",
    description: "Develop a repeatable evaluation system for an AI application. Compare alternative prompts, retrieval approaches, model configurations, and response strategies against a documented evaluation dataset.",
    tools: "Python · pytest · Evaluation libraries · Tracing tools"
  },
  {
    area: "CAPSTONE ENGINEERING PROJECT",
    title: "End-to-End Agentic AI Application with Retrieval, Tools, and Evaluation",
    description: "Design a complete AI-powered application that combines knowledge retrieval, controlled tool usage, backend services, application logic, evaluation, and deployment preparation.",
    tools: "Python · LangGraph · FastAPI · PostgreSQL · Docker · GitHub"
  }
];

export const roles = [
  {
    name: "Applied AI Engineer",
    description: "Develop AI-powered software applications by combining language models, data retrieval, tools, application logic, and evaluation.",
    skills: "LLMs · RAG · AI application development"
  },
  {
    name: "Generative AI Engineer",
    description: "Build and evaluate generative AI applications, integrate model APIs, and develop reliable workflows for practical use cases.",
    skills: "Language models · Structured outputs · Evaluation"
  },
  {
    name: "AI Software Engineer",
    description: "Integrate AI capabilities into software products while maintaining engineering standards for reliability, security, and maintainability.",
    skills: "Python · FastAPI · Software architecture"
  },
  {
    name: "AI Solutions Engineer",
    description: "Translate business and technical requirements into practical AI solutions, system integrations, and application workflows.",
    skills: "System design · APIs · AI integration"
  }
];

export const faqs = [
  {
    question: "What is Applied AI Engineering?",
    answer: "Applied AI Engineering is a six-month professional learning program focused on developing AI-powered software applications using language models, retrieval systems, tools, application logic, evaluation, and modern software engineering practices."
  },
  {
    question: "Who is this program designed for?",
    answer: "The program is designed primarily for software developers, engineers, technical graduates, data professionals, and individuals with foundational programming knowledge who want to build practical AI applications."
  },
  {
    question: "Is this program suitable for complete beginners?",
    answer: "The program is not primarily designed for individuals who are entirely new to programming. Foundational Python knowledge is recommended. If you are starting from the beginning, Redwood's Data Science & Artificial Intelligence program may be a more suitable learning path."
  },
  {
    question: "Do I need previous artificial intelligence experience?",
    answer: "Previous experience building AI applications is not required. The program introduces language model fundamentals and progresses into retrieval, agents, evaluation, integration, and application development."
  },
  {
    question: "What programming languages will I use?",
    answer: "Python is the primary programming language for the proposed program. You may also work with SQL, structured data formats, API schemas, and configuration files."
  },
  {
    question: "Do I need advanced mathematics?",
    answer: "Advanced mathematical knowledge is not a primary prerequisite. The program focuses on the engineering and integration of AI models rather than developing foundational neural network architectures from scratch. Relevant technical concepts will be introduced when required."
  },
  {
    question: "How long does the program take?",
    answer: "The program is structured across six months. The expected weekly learning commitment, live class schedule, and project requirements will be confirmed before enrollment."
  },
  {
    question: "Are the classes live?",
    answer: "The program is built around live online technical instruction, practical demonstrations, engineering exercises, and independent project work. Recording availability and access conditions will be confirmed before enrollment."
  },
  {
    question: "Can I complete the program while working full-time?",
    answer: "The program is intended for technology professionals, including individuals who are already employed. Discuss your availability, time zone, expected learning commitment, and cohort schedule with admissions."
  },
  {
    question: "What are large language models?",
    answer: "Large language models are machine learning systems capable of processing and generating language and, depending on the model, other supported forms of information. You'll learn how to integrate these models into software applications and understand their capabilities and limitations."
  },
  {
    question: "Will I learn how to build my own foundational LLM?",
    answer: "The program focuses on applied AI engineering using existing language models, model APIs, and approved open-source model environments. Training a large foundational language model from scratch is not the primary objective."
  },
  {
    question: "What is retrieval-augmented generation?",
    answer: "Retrieval-augmented generation, or RAG, is an approach that supplies a language model with relevant external information before it generates a response. The program explores how to build, evaluate, and improve these knowledge-based applications."
  },
  {
    question: "Will I learn advanced RAG?",
    answer: "The proposed curriculum includes document ingestion, embeddings, vector search, hybrid retrieval, metadata filtering, reranking, query transformation, and retrieval evaluation. Advanced topics will be finalized in the detailed syllabus."
  },
  {
    question: "What is an AI agent?",
    answer: "An AI agent is a software system in which a model can help determine actions, interact with defined tools, and work toward a bounded task. You'll learn how to build controlled agentic workflows with appropriate state management, evaluation, and execution boundaries."
  },
  {
    question: "Will I learn multi-agent systems?",
    answer: "The proposed curriculum includes graph-based orchestration, specialized agent components, workflow routing, persistence, and multi-stage AI applications. You'll also learn when simpler software workflows are more appropriate than multi-agent architectures."
  },
  {
    question: "Will I learn Model Context Protocol?",
    answer: "Yes, the proposed curriculum includes an introduction to MCP clients, servers, tools, resources, and controlled integrations with external application functionality."
  },
  {
    question: "Will I work with open-source models?",
    answer: "The program is intended to introduce both model API integration and selected open-source model ecosystems. Exact model environments and computing requirements will be finalized in the detailed syllabus."
  },
  {
    question: "Will I learn model fine-tuning?",
    answer: "The primary program focus is application engineering, retrieval, orchestration, integration, and evaluation. Model adaptation and fine-tuning concepts may be introduced where appropriate, but comprehensive model-training specialization is not the main objective."
  },
  {
    question: "Will I learn how to deploy AI applications?",
    answer: "The proposed curriculum includes backend development, API design, containerization, configuration, testing, and introductory deployment practices. You will prepare practical applications for deployment while considering reliability, security, and maintainability."
  },
  {
    question: "Will I learn AI security?",
    answer: "The proposed program includes practical AI application risks such as prompt injection, sensitive information exposure, excessive tool permissions, unsafe output handling, and access-control considerations. This is an applied engineering introduction, not a comprehensive cybersecurity certification."
  },
  {
    question: "Will I learn evaluation and observability?",
    answer: "Yes. Learners will explore evaluation datasets, regression testing, retrieval quality, response groundedness, task completion, tracing, latency, token usage, and application failure analysis."
  },
  {
    question: "Which frameworks will I use?",
    answer: "The proposed stack includes Python, LangChain, LangGraph, FastAPI, Pydantic, PostgreSQL, approved vector databases, Docker, Git, and MCP development tools. The finalized technology stack will be communicated before enrollment."
  },
  {
    question: "Will I need paid API keys?",
    answer: "Some engineering projects may require access to commercial model APIs or cloud services. Any required additional expenses, included credits, usage allowances, or approved alternatives will be disclosed before enrollment."
  },
  {
    question: "Do I need a dedicated GPU?",
    answer: "Not necessarily. Many application-engineering projects can be developed using model APIs and approved cloud environments. Exact computational requirements depend on the chosen project and model environment."
  },
  {
    question: "What projects will I build?",
    answer: "The proposed projects include structured document processing, enterprise knowledge assistants, retrieval systems, AI agents, multi-agent workflows, MCP integrations, evaluation frameworks, and a complete capstone application. The final project requirements will be listed in the approved syllabus."
  },
  {
    question: "What will I include in my portfolio?",
    answer: "Your intended portfolio includes documented repositories, AI applications, architecture diagrams, evaluation results, API documentation, testing evidence, and a professional capstone demonstration."
  },
  {
    question: "What is the difference between Applied AI Engineering and Data Science & Artificial Intelligence?",
    answer: "Data Science & Artificial Intelligence focuses on programming foundations, statistics, machine learning, deep learning, and introductory applied AI. Applied AI Engineering focuses more specifically on integrating existing AI models into software systems using retrieval, agents, APIs, orchestration, evaluation, and deployment-oriented engineering."
  },
  {
    question: "What is the difference between this program and a prompt engineering course?",
    answer: "Prompt engineering is one part of AI application development. This program extends beyond prompts into software architecture, knowledge retrieval, tool integration, state management, evaluation, security, backend development, and deployment preparation."
  },
  {
    question: "What career support is available?",
    answer: "Redwood's proposed career-development support includes engineering portfolio development, GitHub documentation, resume optimization, LinkedIn guidance, technical interview preparation, AI system design practice, and job-search guidance. The approved service scope will be communicated before enrollment."
  },
  {
    question: "What careers can this program help me prepare for?",
    answer: "The program develops capabilities relevant to Applied AI Engineer, Generative AI Engineer, AI Software Engineer, AI Solutions Engineer, and related technical positions. Eligibility depends on your existing experience, education, technical abilities, portfolio, and employer requirements."
  },
  {
    question: "Does Redwood guarantee an AI engineering job?",
    answer: "No. Redwood provides technical learning and career-development support. Employment decisions are made by employers, and job offers, interviews, compensation, and professional outcomes cannot be guaranteed."
  },
  {
    question: "Will I receive a certificate?",
    answer: "Learners who meet the approved completion and project-assessment requirements receive a Redwood Certificate of Completion."
  },
  {
    question: "How much does the program cost?",
    answer: "Tuition is $12,600 USD for the six-month program. Confirm the payment dates and any applicable charges with admissions before you enroll."
  },
  {
    question: "Can I pay in installments?",
    answer: "Flexible payment arrangements may be available. Admissions can provide the approved payment schedule, total payable amount, applicable charges, and conditions."
  },
  {
    question: "What is the refund policy?",
    answer: "Applicable cancellation and refund conditions will be provided in the approved enrollment agreement before payment."
  },
  {
    question: "How do I enroll?",
    answer: "Book or request a call with admissions to discuss your technical background, learning goals, program requirements, cohort availability, tuition, and enrollment process."
  }
];
