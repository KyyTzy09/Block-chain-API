import * as dotenv from "dotenv";
import FileManagerABI from "../external/FileManagerABI.json";
import { ethers } from "ethers";


const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY!, provider);

export const contract = new ethers.Contract(
  process.env.CONTRACT_ADDRESS!,
  FileManagerABI,
  wallet,
);
