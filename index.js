import mongoose from "mongoose";
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};
connectDB();

// Define a simple schema and model for demonstration purposes
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  address: String,
  createdAt: { type: Date, default: Date.now },
  mobile: String,
  age: Number,
});

// Create a model from the schema
const User = mongoose.model("User", userSchema);

// Example function to create a new user
const createUser = async (name, email, address, mobile, age) => {
  const user = new User({ name, email, address, mobile, age });
  await user.save();
  console.log("User created:", user);
};


// Example function to fetch all users
const fetchUsers = async () => {
  const users = await User.find();
  console.log("All users:", users);
};

// Fetching users
// Apply filter
// Fetch users older than 10
// Fetch users with name "Krishna"
// Fetch users with email ending with "gmail.com"
const fetchFilteredUsers = async () => {
  // const usersOlderThan10 = await User.find({ age: { $gt: 10 } });
  // console.log("Users older than 10:", usersOlderThan10);

  const usersNamedKrishna = await User
  .find({ name: "Krishna" })
  .sort({ age: 1 }) // -1 for descending, 1 for ascending
  .select('name email age'); // Select only specific fields; 
  console.log('Users with name "Krishna":', usersNamedKrishna);

  // const usersWithGmail = await User.find({ email: /@gmail\.com$/ });
  // console.log('Users with email ending with "gmail.com":', usersWithGmail);
};

// Mongoose comparison query operators
// $eq: Equal to
// $ne: Not equal to
// $gt: Greater than
// $gte: Greater than or equal to
// $lt: Less than
// $lte: Less than or equal to
// $in: In array
// $nin: Not in array
const comparisonOperators = async () => {
  const users = await User.find({
    age: { $gte: 20, $lte: 50 },
    name: { $in: ["Kavita", "Arjun"] },
    email: { $ne: null }, // Email should not be null
    mobile: { $nin: ["1234567890", "0987654321"] }, // Mobile should not be in this list
  })
  .select("name age email")
  .sort({ age: -1 }) // Sort by age in descending order
  console.log("Users with comparison operators:", users);
};

// Mongoose logical query operators
// $and: Logical AND
// $or: Logical OR
// $not: Logical NOT
// $nor: Logical NOR
const logicalOperators = async () => {
  const users = await User.find({
    $or: [
      { age: { $lt: 18 } },
      { age: { $gt: 60 } }
    ],
    $and: [
      { email: { $ne: null } },
      { mobile: { $ne: null } }
    ]
  })
  .select("name age email mobile")
  .sort({ age: 1 }) // Sort by age in ascending order
  console.log("Users with logical operators:", users);
};

// Call the function to fetch users with logical operators
logicalOperators();

// Mongoose element regular expression query operators
// $exists: Field exists
// $type: Field is of a specific type
// $regex: Field matches a regular expression
const elementOperators = async () => {
  const users = await User.find({
    email: { $exists: true, $ne: null }, // Email field exists and is not null
    mobile: { $type: "string" }, // Mobile field is of type string
    name: { $regex: /^A/i } // Name starts with 'A', case-insensitive
  })
  .select("name email mobile")
  .sort({ name: 1 }) // Sort by name in ascending order
  console.log("Users with element operators:", users);
};

// Call the function to fetch users with element operators
// elementOperators();

// Call the function to fetch filtered users
// fetchFilteredUsers();
// comparisonOperators();

// Create a new user and fetch all users as a demonstration
// await createUser("Trishika", "trishu@gmail.com", "B-41 Sector 53 Noida", "chanting the names", 4);


//  await fetchUsers();

