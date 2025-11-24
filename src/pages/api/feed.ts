import type { NextApiRequest, NextApiResponse } from "next";
import { feedPosts } from "@/data/mockData";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({ posts: feedPosts });
}
