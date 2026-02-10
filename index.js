const express = require("express");
const axios = require("axios");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: "kanwalpreet1946.be23@chitkara.edu.in",
  });
});

app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;
    let data = null;

    if (body.fibonacci !== undefined) {
      if (typeof body.fibonacci !== "number" || body.fibonacci < 0) {
        return res.status(400).json({ is_success: false });
      }
      data = fibonacci(body.fibonacci);
    } 
    else if (body.prime) {
      if (!Array.isArray(body.prime)) {
        return res.status(400).json({ is_success: false });
      }
      data = primes(body.prime);
    } 
    else if (body.hcf) {
      if (!Array.isArray(body.hcf) || body.hcf.length === 0)
        return res.status(400).json({ is_success: false });

      let result = body.hcf[0];
      for (let i = 1; i < body.hcf.length; i++) {
        result = hcf(result, body.hcf[i]);
      }
      data = result;
    } 
    else if (body.AI) {
      const question = body.AI;

      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          contents: [
            {
              role: "user",
              parts: [{ text: question }],
            },
          ],
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      const aiText = response.data.candidates[0].content.parts[0].text;

      data = aiText.split("\n")[0];
    } 
    else {
      return res.status(400).json({ is_success: false });
    }

    res.status(200).json({
      is_success: true,
      official_email: "kanwalpreet1946.be23@chitkara.edu.in",
      data: data,
    });
  } catch (e) {
    console.log("GEMINI ERROR =>", e.response?.data || e.message);
    res.status(500).json({ is_success: false });
  }
});

function fibonacci(n) {
  if (n === 0) return [0];
  if (n === 1) return [0, 1];

  let arr = [0, 1];
  for (let i = 2; i <= n; i++) {
    arr[i] = arr[i - 1] + arr[i - 2];
  }
  return arr;
}

function primes(arr) {
  return arr.filter((num) => {
    if (num < 2) return false;
    for (let i = 2; i * i <= num; i++) {
      if (num % i === 0) return false;
    }
    return true;
  });
}

function hcf(a, b) {
  while (b) {
    let t = b;
    b = a % b;
    a = t;
  }
  return a;
}

function lcm(a, b) {
  return (a * b) / hcf(a, b);
}

app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});
