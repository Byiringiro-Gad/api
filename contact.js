export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST allowed" });
  }

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Fill all fields" });
  }

  console.log("New message:", name, email, message);

  return res.status(200).json({ success: true });
}