// Part 1 : 

// module.exports = (sequelize, DataTypes) => {
//   const User = sequelize.define("User", {
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true
//     },

//     name: {
//       type: DataTypes.STRING
//     },

//     email: {
//       type: DataTypes.STRING,
//       unique: true,
//       validate: {
//         isEmail: true
//       }
//     },

//     password: {
//       type: DataTypes.STRING,
//       validate: {
//         checkPasswordLength(value) {
//           if (value.length <= 6) {
//             throw new Error("password is too short");
//           }
//         }
//       }
//     },

//     role: {
//       type: DataTypes.ENUM("user", "admin")
//     },

//     createdAt: DataTypes.DATE,
//     updatedAt: DataTypes.DATE
//   },
//   {
//     hooks: {
//       beforeCreate(user) {
//         if (user.name.length <= 2) {
//           throw new Error("name is too short");
//         }
//       }
//     }
//   });

//   return User;
// };

// =============================================================================================

// const { Model } = require("sequelize");

// module.exports = (sequelize, DataTypes) => {
//   class Post extends Model {}

//   Post.init({
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true
//     },

//     title: DataTypes.STRING,
//     content: DataTypes.TEXT,

//     userId: DataTypes.INTEGER,

//     createdAt: DataTypes.DATE,
//     updatedAt: DataTypes.DATE
//   },
//   {
//     sequelize,
//     modelName: "Post",
//     paranoid: true
//   });

//   return Post;
// };

//================================================================================================

// const { Model } = require("sequelize");

// module.exports = (sequelize, DataTypes) => {
//   class Comment extends Model {}

//   Comment.init({
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true
//     },

//     content: DataTypes.TEXT,
//     postId: DataTypes.INTEGER,
//     userId: DataTypes.INTEGER,

//     createdAt: DataTypes.DATE,
//     updatedAt: DataTypes.DATE
//   },
//   {
//     sequelize,
//     modelName: "Comment"
//   });

//   return Comment;
// };

//==============================================================================

//1:
// email: {
//   type: DataTypes.STRING,
//   unique: true,
//   validate: {
//     isEmail: true
//   }
// }

//=============================

// {
//   sequelize,
//   modelName: "Post",
//   paranoid: true
// }

//================================================================================

//2:

// password: {
//   type: DataTypes.STRING,
//   validate: {
//     checkPasswordLength(value) {
//       if (value.length <= 6) {
//         throw new Error("password is too short");
//       }
//     }
//   }
// }

//====================================================================

//3:

// hooks: {
//   beforeCreate(user) {
//     if (user.name.length <= 2) {
//       throw new Error("name is too short");
//     }
//   }
// }

//================================================================================

//Part 2: A- User APIs
//1:

// const express = require("express");
// const router = express.Router();
// const { User } = require("../models");

// router.post("/users/signup", async (req, res) => {
//   try {
//     const { name, email, password, role } = req.body;

//     const user = await User.findOne({ where: { email } });
//     if (user) {
//       return res.json({ message: "Email already exists" });
//     }

//     await User.create({ name, email, password, role });

//     res.json({ message: "User added successfully" });
//   } catch (error) {
//     res.json({ error: error.message });
//   }
// });

// module.exports = router;

//===============================================================================

//2:

// const express = require("express");
// const router = express.Router();
// const { User } = require("../models");

// router.put("/users/:id", async (req, res) => {
//   try {
//     const id = req.params.id;

//     await User.upsert(
//       { id, ...req.body },
//       { validate: false }
//     );

//     res.json({ message: "User created or updated successfully" });
//   } catch (error) {
//     res.json({ error: error.message });
//   }
// });

// module.exports = router;

//========================================================================

//3:

// const express = require("express");
// const router = express.Router();
// const { User } = require("../models");

// router.get("/users/by-email", async (req, res) => {
//   try {
//     const { email } = req.query;

//     const user = await User.findOne({ where: { email } });

//     if (!user) {
//       return res.json({ message: "no user found" });
//     }

//     res.json({ user });
//   } catch (error) {
//     res.json({ error: error.message });
//   }
// });

// module.exports = router;

//=============================================================================

//4:

// const express = require("express");
// const router = express.Router();
// const { User } = require("../models");

// router.get("/users/:id", async (req, res) => {
//   try {
//     const user = await User.findByPk(req.params.id, {
//       attributes: { exclude: ["role"] }
//     });

//     if (!user) {
//       return res.json({ message: "no user found" });
//     }

//     res.json(user);
//   } catch (error) {
//     res.json({ error: error.message });
//   }
// });

// module.exports = router;

//======================================================================================

//B- Post APIs

//1:

// app.post("/posts", (req, res) => {
//   const posts = readData("posts.json");

//   const newPost = {
//     id: posts.length + 1,
//     title: req.body.title,
//     userId: req.body.userId
//   };

//   posts.push(newPost);
//   writeData("posts.json", posts);

//   res.json({ message: "Post created successfully." });
// });

//===============================================================

//2:

// app.delete("/posts/:postId", (req, res) => {
//   const posts = readData("posts.json");
//   const postId = Number(req.params.postId);
//   const userId = req.body.userId;

//   const postIndex = posts.findIndex(p => p.id === postId);

//   if (postIndex === -1) {
//     return res.json({ message: "Post not found." });
//   }

//   if (posts[postIndex].userId !== userId) {
//     return res.json({ message: "You are not authorized to delete this post." });
//   }

//   posts.splice(postIndex, 1);
//   writeData("posts.json", posts);

//   res.json({ message: "Post deleted." });
// });

//=====================================================================================

//3:

// app.get("/posts/details", (req, res) => {
//   const posts = readData("posts.json");
//   const users = readData("users.json");
//   const comments = readData("comments.json");

//   const result = posts.map(post => {
//     const user = users.find(u => u.id === post.userId);
//     const postComments = comments
//       .filter(c => c.postId === post.id)
//       .map(c => ({ id: c.id, content: c.content }));

//     return {
//       id: post.id,
//       title: post.title,
//       user: {
//         id: user.id,
//         name: user.name
//       },
//       comments: postComments
//     };
//   });

//   res.json(result);
// });

//========================================================================

//4:

// app.get("/posts/comment-count", (req, res) => {
//   const posts = readData("posts.json");
//   const comments = readData("comments.json");

//   const result = posts.map(post => {
//     const count = comments.filter(c => c.postId === post.id).length;

//     return {
//       id: post.id,
//       title: post.title,
//       commentCount: count
//     };
//   });

//   res.json(result);
// });

//=============================================================================================

//C- Comment APIs:

//1:

// app.post("/comments", (req, res) => {
//   const comments = readData("comments.json");

//   req.body.comments.forEach(c => {
//     comments.push({
//       id: comments.length + 1,
//       content: c.content,
//       postId: c.postId,
//       userId: c.userId
//     });
//   });

//   writeData("comments.json", comments);

//   res.json({ message: "comments created." });
// });

//=======================================================================

//2:

// app.patch("/comments/:commentId", (req, res) => {
//   const comments = readData("comments.json");
//   const commentId = Number(req.params.commentId);
//   const { userId, content } = req.body;

//   const comment = comments.find(c => c.id === commentId);

//   if (!comment) {
//     return res.json({ message: "comment not found." });
//   }

//   if (comment.userId !== userId) {
//     return res.json({ message: "You are not authorized to update this comment." });
//   }

//   comment.content = content;

//   writeData("comments.json", comments);

//   res.json({ message: "Comment updated." });
// });

//==========================================================================================

//3:

// app.post("/comments/find-or-create", (req, res) => {
//   const comments = readData("comments.json");
//   const { postId, userId, content } = req.body;

//   const foundComment = comments.find(
//     c =>
//       c.postId === postId &&
//       c.userId === userId &&
//       c.content === content
//   );

//   if (foundComment) {
//     return res.json({
//       comment: foundComment,
//       created: false
//     });
//   }

//   const newComment = {
//     id: comments.length + 1,
//     content,
//     postId,
//     userId,
//     createdAt: new Date(),
//     updatedAt: new Date()
//   };

//   comments.push(newComment);
//   writeData("comments.json", comments);

//   res.json({
//     comment: newComment,
//     created: true
//   });
// });

//===============================================================================

//4:

// app.get("/comments/search", async (req, res) => {
//   const { word } = req.query;

//   const comments = await Comment.find({
//     content: { $regex: word, $options: "i" } // i = case insensitive
//   });

//   if (comments.length === 0) {
//     return res.json({ message: "no comments found." });
//   }

//   res.json({
//     count: comments.length,
//     comments: comments
//   });
// });

//=======================================================================================

//5:

// app.get("/comments/newest/:postId", async (req, res) => {
//   const { postId } = req.params;

//   const comments = await Comment.find({ postId })
//     .sort({ createdAt: -1 })
//     .limit(3);

//   res.json(comments);
// });

//==========================================================================

//6:

// app.get("/comments/details/:id", async (req, res) => {
//   const { id } = req.params;

//   const comment = await Comment.findById(id);
//   if (!comment) {
//     return res.json({ message: "no comment found" });
//   }

//   const user = await User.findById(comment.userId);
//   const post = await Post.findById(comment.postId);

//   res.json({
//     id: comment._id,
//     content: comment.content,
//     user: user
//       ? {
//           id: user._id,
//           name: user.name,
//           email: user.email
//         }
//       : null,
//     post: post
//       ? {
//           id: post._id,
//           title: post.title,
//           content: post.content
//         }
//       : null
//   });
// });

//===================================================================



