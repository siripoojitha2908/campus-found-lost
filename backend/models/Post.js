import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    type: { type: String, enum: ['lost', 'found'], required: true },
    category: {
      type: String,
      enum: ['ID Card', 'Wallet', 'Keys', 'Mobile Phone', 'Earphones', 'Laptop', 'Books', 'Water Bottle', 'Charger', 'Other'],
      required: true
    },
    description: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    image: { type: String, default: '' },
    status: { type: String, enum: ['open', 'claimed', 'returned'], default: 'open' },
    approved: { type: Boolean, default: false },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
  },
  { timestamps: true }
);

export default mongoose.model('Post', postSchema);
