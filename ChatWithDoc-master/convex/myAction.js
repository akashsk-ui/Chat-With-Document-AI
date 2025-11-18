import { ConvexVectorStore } from "@langchain/community/vectorstores/convex";
import { action } from "./_generated/server.js";
import {api} from "./_generated/api.js"
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import {TaskType} from "@google/generative-ai"
import { v } from "convex/values"
import {OpenAIEmbeddings } from "@langchain/openai"

export const ingest = action({
  args: {
    splitText:v.any(),
    fileId:v.string()
  },
  handler: async (ctx,args) => {
    // Create metadata array with same length as splitText
    const metadata = args.splitText.map(() => ({
      fileId: args.fileId
    }));

    await ConvexVectorStore.fromTexts(
      args.splitText,
      metadata,
      new GoogleGenerativeAIEmbeddings({
        apiKey:'AIzaSyBcUv_3oNrEUgEo1cFY_DYgBkNfO1cnawg',
        model: "text-embedding-004", // 768 dimensions
        taskType: TaskType.RETRIEVAL_DOCUMENT,
        title: "Document title",
      }),
      { ctx }
    );
    return "Completed"
  },
});

export const search = action({
  args: {
    query: v.string(),
    fileId:v.string()
  },
  handler: async (ctx, args) => {
    const vectorStore = new ConvexVectorStore(
      new GoogleGenerativeAIEmbeddings({
        apiKey:'AIzaSyBcUv_3oNrEUgEo1cFY_DYgBkNfO1cnawg',
        model: "text-embedding-004", // 768 dimensions
        taskType: TaskType.RETRIEVAL_DOCUMENT,
        title: "Document title",
      }), { ctx });

    const resultOne = await (await vectorStore.similaritySearch(args.query, 1))
    .filter(q=>q.metadata.fileId==args.fileId)
    console.log(resultOne);

    return JSON.stringify(resultOne);
  },
});