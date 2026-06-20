import "dotenv/config";
import { Hono } from "hono";
import { contract } from "./utils/blockchain";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.post("/upload", async (c) => {
  const { userId, chatId, fileHash } = await c.req.json();

  try {
    // Panggil fungsi addFile dari smart contract
    const tx = await contract.addFile(userId, chatId, fileHash);

    // Tunggu transaksi masuk ke blok (mined)
    const receipt = await tx.wait();

    // Ambil data dari event (Opsional, sesuaikan dengan index event-mu)
    return c.json({
      success: true,
      txHash: receipt.hash,
    });
  } catch (error: any) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

app.get("/file", async (c) => {
  const userId = c.req.query("userId");
  const chatId = c.req.query("chatId");

  if (!userId || !chatId) {
    return c.json(
      { success: false, error: "userId and chatId are required" },
      400,
    );
  }

  try {
    const file = await contract.getChatFile(userId, chatId);

    const formattedFile = {
      chatId: file.chatId,
      fileHash: file.fileHash,
      createdAt: file.createdAt.toString(), // <--- BigInt diubah ke string
      owner: file.owner,
    };

    return c.json({ success: true, data: formattedFile });
  } catch (error: any) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

app.get("/user-file", async (c) => {
  const userId = c.req.query("userId");

  if (!userId) {
    return c.json(
      { success: false, error: "userId and chatId are required" },
      400,
    );
  }

  try {
    const file = await contract.getUserFiles(userId);

    const files = file.map((f : any) => ({
      chatId: f.chatId,
      fileHash: f.fileHash,
      createdAt: f.createdAt.toString(), // <--- BigInt diubah ke string
      owner: f.owner,
    }));

    return c.json({ success: true, data: files });
  } catch (error: any) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

export default app;
