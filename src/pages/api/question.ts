import type { NextApiRequest, NextApiResponse } from "next";
import { communityHighlight, featuredQuestion } from "@/data/mockData";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({
    featured: featuredQuestion,
    community: communityHighlight,
  });
}
