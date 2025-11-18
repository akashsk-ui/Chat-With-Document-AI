import { mutation } from './_generated/server';
import { v } from 'convex/values';
import { query } from './_generated/server';


export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

export const AddFileEntryToDb = mutation({
  args: {
    fileId: v.string(),
    storageId: v.string(),
    fileName: v.string(),
    createdBy: v.string(),
    fileUrl:v.string() // e.g., userId from auth or context
  },
  handler: async (ctx, args) => {
    await ctx.db.insert('pdfFiles', {
      fileId: args.fileId, 
      storageId: args.storageId,
      fileName: args.fileName,
      fileUrl:args.fileUrl,
      createdBy: args.createdBy
    });
    return 'Inserted';
  },
});

export const getFileUrl=mutation({
  args:{
    storageId:v.string(),
  },
  handler:async(ctx,args)=>{
    const url=await ctx.storage.getUrl(args.storageId);
    return url;
  }
})

export const GetFileRecord=query({
  args:{
    fileId:v.string()
  },
  handler:async(ctx,args)=>{
    const result=await ctx.db.query('pdfFiles').filter((q)=>q.eq(q.field('fileId'),args.fileId))
    .collect();
    console.log(result);

    return result[0];
  }
})

export const GetUserFiles=query({
  args:{
    userEmail:v.string()
    },
  handler:async(ctx,args)=>{
   
    const result=await ctx.db.query('pdfFiles')
    .filter((q)=>q.eq(q.field('createdBy'),args.userEmail))
    .collect();
    console.log(result);

    return result;
  }
})