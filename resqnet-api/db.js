import mongoose from "mongoose";

const stripQuotes = (value) => value?.trim().replace(/^['"]|['"]$/g, "");

const buildMongoUri = () => {
  const directUri = stripQuotes(process.env.MONGO_URI);
  if (directUri) {
    return directUri;
  }

  const username = stripQuotes(process.env.MONGO_USERNAME);
  const password = stripQuotes(process.env.MONGO_PASSWORD);
  const cluster = stripQuotes(process.env.MONGO_CLUSTER);
  const database = stripQuotes(process.env.MONGO_DB_NAME) || "resqnet";

  if (username && password && cluster) {
    const auth = `${encodeURIComponent(username)}:${encodeURIComponent(password)}`;
    return `mongodb+srv://${auth}@${cluster}/${database}?retryWrites=true&w=majority`;
  }

  throw new Error(
    "MongoDB configuration is missing. Set MONGO_URI or MONGO_USERNAME, MONGO_PASSWORD, and MONGO_CLUSTER."
  );
};

const connectDB = async () => {
  try {
    const uri = buildMongoUri();

    await mongoose.connect(uri);
    console.log('MongoDB Connected');
  } catch (err) {
    const hint =
      /bad auth|authentication failed/i.test(err.message || "")
        ? " Check your MongoDB username/password and make sure any special characters are URL-encoded, or use MONGO_USERNAME/MONGO_PASSWORD/MONGO_CLUSTER."
        : "";

    console.error("DB ERROR:", err.message + hint);
    throw err;
  }
};

export default connectDB;
