// `topic` is the slug of the page that explains the term in full.
export const glossary: { term: string; meaning: string; topic: string }[] = [
  { term: 'Agent', meaning: 'A model that uses tools in a loop, choosing each step from the result of the last.', topic: 'agents' },
  { term: 'Chunk', meaning: 'A passage cut from a longer document so it can be found by search.', topic: 'rag' },
  { term: 'Context window', meaning: 'The most text, counted in tokens, that a model can take in at once.', topic: 'context' },
  { term: 'Embedding', meaning: 'A list of numbers that represents meaning, so that similar passages sit close together.', topic: 'rag' },
  { term: 'Eval', meaning: 'A repeatable test of an AI system, made from example inputs and what a good answer needs.', topic: 'testing-and-safety' },
  { term: 'Hallucination', meaning: 'A made-up fact stated as if it were true.', topic: 'models' },
  { term: 'MCP', meaning: 'Model Context Protocol, a shared standard for connecting AI apps to tools and data.', topic: 'mcp' },
  { term: 'MCP server', meaning: 'A program that offers tools, resources or prompts to AI apps through MCP.', topic: 'mcp' },
  { term: 'Prompt', meaning: 'The text you give a model to get a response.', topic: 'context' },
  { term: 'Prompt injection', meaning: 'Text hidden in a document, page or message that tries to give the model orders.', topic: 'testing-and-safety' },
  { term: 'RAG', meaning: 'Retrieval-augmented generation: search first, then answer from what was found.', topic: 'rag' },
  { term: 'Token', meaning: 'A word or part of a word. Models read, write and are usually priced in tokens.', topic: 'models' },
  { term: 'Tool', meaning: 'An action a model can ask an app to run, such as a search or a database lookup.', topic: 'mcp' },
  { term: 'Weights', meaning: 'The numbers inside a model that are set by training and hold what it learned.', topic: 'models' },
  { term: 'Workflow', meaning: 'Steps fixed in code, with a model called at some of them.', topic: 'agents' },
];
