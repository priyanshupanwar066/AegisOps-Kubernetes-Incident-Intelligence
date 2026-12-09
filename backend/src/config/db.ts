import mongoose from 'mongoose';

const getMongoUri = () => {
  if (process.env.MONGODB_URI) {
    return process.env.MONGODB_URI;
  }

  if (process.env.MONGO_URI) {
    return process.env.MONGO_URI;
  }

  if (process.env.MONGODB_USERNAME && process.env.MONGODB_PASSWORD) {
    const username = encodeURIComponent(process.env.MONGODB_USERNAME);
    const password = encodeURIComponent(process.env.MONGODB_PASSWORD);
    return `mongodb+srv://${username}:${password}@cluster0.aalr0fs.mongodb.net/cartix?retryWrites=true&w=majority`;
  }

  return 'mongodb://127.0.0.1:27017/cartix';
};

const connectDB = async () => {
  const uri = getMongoUri();
  await mongoose.connect(uri, {
    autoIndex: true,
  } as mongoose.ConnectOptions);
  console.log('MongoDB connected');
};

export default connectDB;
