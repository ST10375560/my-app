import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

const profileSchema = new mongoose.Schema({
  name: String,
  surname: String,
  picture: String
});
const Profile = mongoose.model("Profile", profileSchema);

app.get("/profile", async (req, res) => {
  const profile = await Profile.findOne();
  res.json(profile);
});

app.put("/profile", async (req, res) => {
  const { name, surname, picture } = req.body;
  let profile = await Profile.findOne();
  if (!profile) {
    profile = new Profile({ name, surname, picture });
  } else {
    profile.name = name;
    profile.surname = surname;
    profile.picture = picture;
  }
  await profile.save();
  res.json(profile);
});

app.listen(5000, () => console.log("Server running on port 5000"));
