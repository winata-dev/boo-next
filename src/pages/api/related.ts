import type { NextApiRequest, NextApiResponse } from "next";
import { relatedQuestions } from "@/data/mockData";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({ related: relatedQuestions });
}
