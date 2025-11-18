import { v } from "convex/values";
import { mutation ,query} from "./_generated/server";

export const createUser = mutation({
    args: {
        email: v.string(),
        userName: v.string(),
        imageUrl: v.string()
    },
    handler: async (ctx, args) => {
        try {
            if (!args.email) {
                throw new Error('Email is required');
            }

            console.log('Creating user with args:', args);
            
            // Check if user already exists
            const existingUser = await ctx.db.query('users')
                .filter((q) => q.eq(q.field('email'), args.email))
                .collect();

            console.log('Existing user check result:', existingUser);

            // If user exists, return the existing user
            if (existingUser && existingUser.length > 0) {
                console.log('User already exists:', existingUser[0]);
                return existingUser[0];
            }

            // Create new user
            const newUser = {
                email: args.email,
                userName: args.userName || 'Anonymous User',
                imageUrl: args.imageUrl || 'https://www.gravatar.com/avatar/?d=mp',
                upgrade: false
            };

            console.log('Creating new user with data:', newUser);
            
            const insertedUser = await ctx.db.insert('users', newUser);
            console.log('New user created with ID:', insertedUser);

            // Fetch and return the complete user object
            const createdUser = await ctx.db.get(insertedUser);
            console.log('Created user data:', createdUser);
            
            return createdUser;
        } catch (error) {
            console.error('Error in createUser mutation:', error);
            throw error;
        }
    }
})

export const userUpgradePlan=mutation({
    args:{
        userEmail:v.string()
    },
    handler:async(ctx,args)=>{
        try {
            console.log('Attempting to upgrade user plan for email:', args.userEmail);
            
            const result = await ctx.db.query('users')
                .filter(q => q.eq(q.field('email'), args.userEmail))
                .collect();
                
            console.log('Query result:', result);
            
            if (!result || result.length === 0) {
                console.log('No user found with email:', args.userEmail);
                return 'error: user not found';
            }
            
            const user = result[0];
            if (!user || !user._id) {
                console.log('Invalid user object:', user);
                return 'error: invalid user data';
            }
            
            console.log('Upgrading user with ID:', user._id);
            await ctx.db.patch(user._id, { upgrade: true });
            return 'success';
        } catch (error) {
            console.error('Error in userUpgradePlan mutation:', error);
            return 'error: ' + error.message;
        }
    }
})

export const GetUserInfo=query({
    args:{
        userEmail:v.optional(v.string())
    },
    handler:async(ctx,args)=>{
        if(!args.userEmail){
            return ;
        }
        const result=await ctx.db.query('users').filter(q=>q.eq(q.field('email'),args?.userEmail)).collect();
        return result[0];
    }
})
    
    